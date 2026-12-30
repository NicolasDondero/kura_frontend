export type RolUsuario = 'admin' | 'medico' | 'recepcionista';

export interface Clinica {
  id: string;
  nombre: string;
  slug: string;
  direccion: string | null;
  telefono: string | null;
  timezone: string;
  activa: boolean;
}

export interface Usuario {
  id: string;
  clinicaId: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
  especialidad: string | null;
  activo: boolean;
  createdAt: string;
}

export interface AuthSession {
  token: string;
  expiresIn: number;
  usuario: Usuario;
  clinica: Clinica;
}

export interface SaludData {
  servicio: string;
  estado: 'ok';
  entorno: string;
  timestamp: string;
  db?: {
    estado: 'ok';
    latenciaMs: number;
  };
}

export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
}

export interface ApiErrorDetail {
  campo?: string;
  mensaje: string;
}

export interface ApiErrorPayload {
  codigo: string;
  mensaje: string;
  detalles?: ApiErrorDetail[];
}

export interface ApiErrorResponse {
  ok: false;
  error: ApiErrorPayload;
}
