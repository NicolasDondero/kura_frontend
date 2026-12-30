import {
  CalendarDays,
  CreditCard,
  FileText,
  Globe,
  UserCog,
  Users,
} from 'lucide-react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PlaceholderPage } from './components/PlaceholderPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import type { RolUsuario } from './types/api';

function ProtectedRoute({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles?: RolUsuario[];
}) {
  const { usuario, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
        Cargando sesión...
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/t/:slug"
            element={
              <div className="min-h-screen bg-slate-50 p-6">
                <PlaceholderPage
                  titulo="Agenda pública online"
                  descripcion="Aquí los pacientes van a ver los horarios disponibles de la clínica y reservar su turno sin iniciar sesión."
                  version="v0.3"
                  tarjeta="KR-10"
                  icon={Globe}
                />
              </div>
            }
          />

          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route
              path="/agenda"
              element={
                <PlaceholderPage
                  titulo="Agenda de turnos"
                  descripcion="Vista diaria y semanal por profesional con cambio rápido de estado (pendiente, confirmado, en sala, en consulta, completado)."
                  version="v0.3"
                  tarjeta="KR-10"
                  icon={CalendarDays}
                />
              }
            />
            <Route
              path="/pacientes"
              element={
                <PlaceholderPage
                  titulo="Padrón de pacientes"
                  descripcion="Listado paginado con búsqueda por nombre, apellido o DNI, alta y edición."
                  version="v0.3"
                  tarjeta="KR-10"
                  icon={Users}
                />
              }
            />
            <Route
              path="/pagos"
              element={
                <PlaceholderPage
                  titulo="Señas y pagos"
                  descripcion="Registro manual de señas (efectivo / transferencia) e integración con links de Mercado Pago."
                  version="v0.4"
                  tarjeta="KR-14"
                  icon={CreditCard}
                />
              }
            />
            <Route
              path="/hce"
              element={
                <ProtectedRoute roles={['admin', 'medico']}>
                  <PlaceholderPage
                    titulo="Historia Clínica Electrónica"
                    descripcion="Timeline cronológico de evoluciones, diagnósticos e indicaciones. Restringido a roles clínicos."
                    version="v1.0"
                    tarjeta="KR-16"
                    icon={FileText}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/equipo"
              element={
                <ProtectedRoute roles={['admin']}>
                  <PlaceholderPage
                    titulo="Equipo de la clínica"
                    descripcion="ABM de profesionales, recepcionistas y administradores (conectado a /api/usuarios)."
                    version="v0.3"
                    tarjeta="KR-10"
                    icon={UserCog}
                  />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
