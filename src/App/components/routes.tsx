import { createBrowserRouter, Navigate } from "react-router";
import { Onboarding } from "./components/Onboarding";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { MainApp } from "./components/MainApp";

// Helper para verificar se usuário está autenticado
function isAuthenticated() {
  return localStorage.getItem("safeher_user") !== null;
}

// Helper para verificar se usuário já viu o onboarding
function hasSeenOnboarding() {
  return localStorage.getItem("safeher_onboarding_seen") === "true";
}

// Componente para proteger rotas
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/welcome" replace />;
  }
  return <>{children}</>;
}

// Componente para redirecionar usuários autenticados
function AuthRoute({ children }: { children: React.ReactNode }) {
  if (isAuthenticated()) {
    return <Navigate to="/app" replace />;
  }
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={isAuthenticated() ? "/app" : hasSeenOnboarding() ? "/login" : "/welcome"} replace />,
  },
  {
    path: "/welcome",
    element: (
      <AuthRoute>
        <Onboarding />
      </AuthRoute>
    ),
  },
  {
    path: "/login",
    element: (
      <AuthRoute>
        <Login />
      </AuthRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <AuthRoute>
        <Register />
      </AuthRoute>
    ),
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <MainApp />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);