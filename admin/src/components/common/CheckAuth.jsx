import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  // Case 1: Not logged in → must go to login
  if (
    !isAuthenticated &&
    !location.pathname.includes("/auth/login") &&
    !location.pathname.includes("/auth/register")
  ) {
    return <Navigate to="/auth/login" replace />;
  }

  // Case 2: Already logged in → prevent access to login/register again
  if (
    isAuthenticated &&
    (location.pathname.includes("/auth/login") ||
      location.pathname.includes("/auth/register"))
  ) {
    // Only admin allowed
    if (user?.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    } else {
      return <Navigate to="/unauth" replace />;
    }
  }

  // Case 3: Logged in but not admin, trying to hit admin routes → block
  if (
    isAuthenticated &&
    user?.role !== "admin" &&
    location.pathname.startsWith("/admin")
  ) {
    return <Navigate to="/unauth" replace />;
  }

  // Case 4: Root path "/" → redirect depending on role
  if (location.pathname === "/") {
    if (!isAuthenticated) {
      return <Navigate to="/auth/login" replace />;
    } else {
      if (user?.role === "admin") {
        return <Navigate to="/admin/dashboard" replace />;
      } else {
        return <Navigate to="/unauth" replace />;
      }
    }
  }

  // ✅ Otherwise allow access
  return <>{children}</>;
}

export default CheckAuth;
