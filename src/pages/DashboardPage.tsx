import { Activity, Building2, CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { API_BASE_URL, apiFetch } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { SaludData } from '../types/api';

export function DashboardPage() {
  const { usuario, clinica } = useAuth();
  const [salud, setSalud] = useState<SaludData | null>(null);
  const [errorSalud, setErrorSalud] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    apiFetch<SaludData>('/salud?db=1', { auth: false })
      .then((data) => {
        if (!cancelled) setSalud(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorSalud(err instanceof Error ? err.message : 'Sin respuesta');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Hola, {usuario?.nombre}
        </h2>
        <p className="text-sm text-slate-600">
          Esqueleto base de Kura Web operativo y conectado a la API REST.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-2 text-slate-700">
            <Building2 className="h-5 w-5 text-kura-700" />
            <h3 className="text-sm font-bold">Clínica activa</h3>
          </div>
          <p className="text-base font-semibold text-slate-900">
            {clinica?.nombre}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Slug: <code>{clinica?.slug}</code> · Zona horaria:{' '}
            <code>{clinica?.timezone}</code>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-2 text-slate-700">
            <Activity className="h-5 w-5 text-kura-700" />
            <h3 className="text-sm font-bold">Estado de la API</h3>
          </div>
          {salud ? (
            <div className="flex items-center gap-2 text-sm text-emerald-700">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
              <span>
                Online ({salud.entorno}) · D1 ok ({salud.db?.latenciaMs ?? 0} ms)
              </span>
            </div>
          ) : errorSalud ? (
            <div className="flex items-center gap-2 text-sm text-red-700">
              <XCircle className="h-4.5 w-4.5 shrink-0" />
              <span>{errorSalud}</span>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Verificando conexión...</p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Endpoint: <code>{API_BASE_URL}</code>
          </p>
        </div>
      </div>
    </div>
  );
}
