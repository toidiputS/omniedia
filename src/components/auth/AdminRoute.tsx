import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

interface AdminRouteProps {
  children: ReactNode;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    // You could render a loading spinner here
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Development bypass - allow admin access without authentication
  if ((!user || !isAdmin) && import.meta.env.DEV) {
    console.log("🚀 Development mode: Granting admin access");
    return <>{children}</>;
  }

  if (!user) {
    // Redirect to the login page if not authenticated
    return (
      <Navigate to="/auth/login" state={{ from: location.pathname }} replace />
    );
  }

  if (!isAdmin) {
    // Redirect to dashboard if authenticated but not admin
    return <Navigate to="/" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
