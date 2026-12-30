import {
  CalendarDays,
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { RolUsuario } from '../types/api';

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: RolUsuario[];
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    label: 'Inicio',
    icon: LayoutDashboard,
    roles: ['admin', 'medico', 'recepcionista'],
    end: true,
  },
  {
    to: '/agenda',
    label: 'Agenda',
    icon: CalendarDays,
    roles: ['admin', 'medico', 'recepcionista'],
  },
  {
    to: '/pacientes',
    label: 'Pacientes',
    icon: Users,
    roles: ['admin', 'medico', 'recepcionista'],
  },
  {
    to: '/pagos',
    label: 'Señas y pagos',
    icon: CreditCard,
    roles: ['admin', 'medico', 'recepcionista'],
  },
  {
    to: '/hce',
    label: 'Historia clínica',
    icon: FileText,
    roles: ['admin', 'medico'],
  },
  {
    to: '/equipo',
    label: 'Equipo',
    icon: UserCog,
    roles: ['admin'],
  },
];

const ROL_LABEL: Record<RolUsuario, string> = {
  admin: 'Administrador',
  medico: 'Profesional',
  recepcionista: 'Recepción',
};

export function AppLayout() {
  const { usuario, clinica, logout } = useAuth();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const visibleItems = usuario
    ? NAV_ITEMS.filter((item) => item.roles.includes(usuario.rol))
    : [];

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* Overlay mobile */}
      {menuAbierto && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setMenuAbierto(false)}
          className="fixed inset-0 z-20 bg-slate-900/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform md:static md:translate-x-0 ${
          menuAbierto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-kura-700 text-sm font-extrabold text-white">
              K
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-900">
                Kura
              </p>
              <p className="max-w-[140px] truncate text-xs text-slate-500">
                {clinica?.nombre ?? 'Consultorio'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuAbierto(false)}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Cerrar menú"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Navegación principal">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuAbierto(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-kura-50 text-kura-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <div className="mb-2 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-kura-700" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                {usuario?.nombre}
              </p>
              <p className="text-xs text-slate-500">
                {usuario ? ROL_LABEL[usuario.rol] : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            <LogOut className="h-4 w-4" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuAbierto(true)}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-slate-900">
                {clinica?.nombre ?? 'Kura'}
              </h1>
              {clinica?.slug && (
                <p className="text-xs text-slate-500">
                  Agenda pública: <code>/t/{clinica.slug}</code>
                </p>
              )}
            </div>
          </div>
          <span className="hidden rounded-full bg-kura-50 px-3 py-1 text-xs font-semibold text-kura-800 sm:inline-flex">
            {usuario ? ROL_LABEL[usuario.rol] : ''}
          </span>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
