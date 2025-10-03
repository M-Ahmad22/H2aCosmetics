import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/auth-slice";
import { Skeleton } from "@/components/ui/skeleton";

// Layouts
import AdminLayout from "./components/admin-view/AdminLayout";
import AuthLayout from "./components/auth/AuthLayout";

// Auth Pages
import AuthLogin from "./Pages/auth/AuthLogin";
import AuthRegister from "./Pages/auth/AuthRegister";

// Admin Pages
import AdminDashboard from "./Pages/admin-view/AdminDashboard";
import AdminFeature from "./Pages/admin-view/AdminFeature";
import AdminOrders from "./Pages/admin-view/AdminOrders";
import AdminProducts from "./Pages/admin-view/AdminProducts";

// Common Pages
import NotFound from "./Pages/notFound/NotFound";
import UnAuthPage from "./Pages/unath-page";
import CheckAuth from "./components/common/CheckAuth";

const App = () => {
  const { user, isAuthenticated, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Skeleton className="w-[300px] h-[50px]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Routes>
        {/* Auth Routes */}
        <Route
          path="/auth"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <AuthLayout />
            </CheckAuth>
          }
        >
          <Route path="login" element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>

        {/* Admin Routes - Protected by role */}
        <Route
          path="/admin"
          element={
            <CheckAuth
              isAuthenticated={isAuthenticated}
              user={user}
              role="admin"
            >
              <AdminLayout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="features" element={<AdminFeature />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>

        {/* Redirect root → login */}
        <Route path="/" element={<Navigate to="/auth/login" replace />} />

        {/* Unauthorized page */}
        <Route path="/unauth" element={<UnAuthPage />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
