import type { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
  titulo: string;
  descripcion: string;
  version: string;
  tarjeta: string;
  icon: LucideIcon;
}

export function PlaceholderPage({
  titulo,
  descripcion,
  version,
  tarjeta,
  icon: Icon,
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-kura-50 text-kura-700">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{titulo}</h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              {version} · {tarjeta}
            </span>
          </div>
          <p className="text-sm text-slate-600">{descripcion}</p>
        </div>
      </div>
    </div>
  );
}
