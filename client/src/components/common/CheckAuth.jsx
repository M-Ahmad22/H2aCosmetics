import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  console.log(location.pathname, isAuthenticated);

  // Handle root route "/"
  if (location.pathname === "/") {
    if (!isAuthenticated) {
      // Guests go to shop home by default
      return <Navigate to="/shop/home" />;
    } else {
      // Redirect based on role
      if (user?.role === "admin") {
        return <Navigate to="/admin/dashboard" />;
      } else {
        return <Navigate to="/shop/home" />;
      }
    }
  }

  // Restrict shop pages that NEED login
  if (
    !isAuthenticated &&
    (location.pathname.includes("/account") ||
      location.pathname.includes("/checkout"))
  ) {
    return <Navigate to="/auth/login" />;
  }

  // Already logged in → prevent going back to login/register
  if (
    isAuthenticated &&
    (location.pathname.includes("/login") ||
      location.pathname.includes("/register"))
  ) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/dashboard" />;
    } else {
      return <Navigate to="/shop/home" />;
    }
  }

  // Restrict shop access for admin
  if (
    isAuthenticated &&
    user?.role === "admin" &&
    location.pathname.includes("shop")
  ) {
    return <Navigate to="/admin/dashboard" />;
  }

  // Restrict admin routes for non-admins
  if (
    isAuthenticated &&
    user?.role !== "admin" &&
    location.pathname.includes("admin")
  ) {
    return <Navigate to="/unauth" />;
  }

  return <>{children}</>;
}

export default CheckAuth;
