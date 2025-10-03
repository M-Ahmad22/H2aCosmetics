import React from "react";
import { Outlet } from "react-router-dom";
// import LandingPage from "@/Pages/landing-page/LandingPage";
import LoginIn from "../../Pages/auth/AuthLogin";

const AuthLayout = () => {
  return (
    <>
      <div className="flex w-100 min-h-screen">
        <div className="hidden lg:flex w-1/2 bg-black text-primary-foreground  justify-center items-center text-4xl">
          MUHAMMAD AHMAD TAHIR
          {/* <LandingPage /> */}
        </div>
        <div className="flex justify-center items-center w-1/2">
          {/* <Outlet /> */}
          <LoginIn />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;
