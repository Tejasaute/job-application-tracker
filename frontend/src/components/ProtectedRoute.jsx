import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-6">
        <div className="w-full max-w-md border border-border bg-surface p-6 space-y-4">
          <div className="h-4 w-32 bg-white/10 animate-pulse" />
          <div className="h-3 w-full bg-white/5 animate-pulse" />
          <div className="h-3 w-2/3 bg-white/5 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
