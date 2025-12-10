import { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth.tsx";
import { Loader2Icon } from "lucide-react";

export default function ProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const { user, loading } = useAuth();

  if (loading) return <Loader2Icon />;

  const allow = ["staff", "admin"];
  const roles = Array.isArray(user?.user.roles) ? user.user.roles : [];
  if (!user || !roles.some((r: any) => allow.includes(r))) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
