
import { Navigate, Outlet } from "react-router-dom";

import useAuthStore from "../../store/authStore";
import type { User } from "../../types/User";

interface ProtectedRouteProps {
  allowedRoles?: User["role"][];
}

function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const user = useAuthStore((state) => state.user);

  // Check whether the user is logged in
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check whether the user has permission
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Allow access to the requested page
  return <Outlet />;
}

export default ProtectedRoute;
