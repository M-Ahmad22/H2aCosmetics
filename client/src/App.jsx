import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/auth-slice";
import { Skeleton } from "@/components/ui/skeleton";

// Layouts
import AuthLayout from "./components/auth/AuthLayout";
import ShoppingLayout from "./components/shopping-view/ShoppingLayout";

// Auth Pages
import AuthLogin from "./Pages/auth/AuthLogin";
import AuthRegister from "./Pages/auth/AuthRegister";

// Shopping Pages
import Account from "./Pages/shopping-view/Account";
import Checkout from "./Pages/shopping-view/Checkout";
import Listing from "./Pages/shopping-view/Listing";
import Home from "./Pages/shopping-view/Home";
import PaypalReturnPage from "./Pages/shopping-view/PaypalReturnPage";
import PaymentSuccessPage from "./Pages/shopping-view/PaymentSuccessPage";
import SearchProducts from "./Pages/shopping-view/SearchProduct";

// Landing Page
import LandingPage from "./Pages/landing-page/LandingPage";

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

        {/* Shopping Routes */}
        <Route
          path="/shop"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <ShoppingLayout />
            </CheckAuth>
          }
        >
          <Route path="home" element={<Home />} />
          <Route path="account" element={<Account />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="listing" element={<Listing />} />
          <Route path="search" element={<SearchProducts />} />
          <Route path="paypal-return" element={<PaypalReturnPage />} />
          <Route path="payment-success" element={<PaymentSuccessPage />} />
        </Route>

        {/* Landing Page as Default */}
        {/* <Route path="/" element={<LandingPage />} /> */}
        <Route path="/" element={<Navigate to="/shop/home" />} />

        {/* Unauthorized page */}
        <Route path="/unauth" element={<UnAuthPage />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
