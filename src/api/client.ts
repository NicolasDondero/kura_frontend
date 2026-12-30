import type {
  ApiErrorPayload,
  ApiErrorResponse,
  ApiSuccessResponse,
} from '../types/api';

const TOKEN_STORAGE_KEY = 'kura.auth.token';

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8787/api'
).replace(/\/+$/, '');

export class ApiClientError extends Error {
  readonly status: number;
  readonly codigo: string;
  readonly detalles?: ApiErrorPayload['detalles'];

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.mensaje);
    this.name = 'ApiClientError';
    this.status = status;
    this.codigo = payload.codigo;
    this.detalles = payload.detalles;
  }
}

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Entornos sin almacenamiento disponible
  }
}

let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

type ApiFetchOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  auth?: boolean;
};

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { body, auth = true, headers: customHeaders, ...rest } = options;
  const headers = new Headers(customHeaders);

  if (body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  let response: Response;
  try {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
      ...rest,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiClientError(0, {
      codigo: 'ERROR_RED',
      mensaje: 'No se pudo conectar con el servidor. Verificá tu conexión.',
    });
  }

  let payload: ApiSuccessResponse<T> | ApiErrorResponse | null = null;
  try {
    payload = (await response.json()) as
      | ApiSuccessResponse<T>
      | ApiErrorResponse;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || !payload.ok) {
    const errorPayload: ApiErrorPayload =
      payload && !payload.ok
        ? payload.error
        : {
            codigo: 'ERROR_HTTP',
            mensaje: `Error inesperado del servidor (HTTP ${response.status}).`,
          };

    if (
      auth &&
      (response.status === 401 ||
        errorPayload.codigo === 'USUARIO_INACTIVO' ||
        errorPayload.codigo === 'CLINICA_INACTIVA') &&
      unauthorizedHandler
    ) {
      unauthorizedHandler();
    }

    throw new ApiClientError(response.status, errorPayload);
  }

  return payload.data;
}
