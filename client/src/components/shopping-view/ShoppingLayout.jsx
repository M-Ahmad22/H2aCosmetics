import React from "react";
import ShoppingHeader from "./ShoppingHeader";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
// import LandingPage from "@/Pages/landing-page/LandingPage";

const ShoppingLayout = () => {
  return (
    <>
      <div className="flex flex-col bg-white">
        <ShoppingHeader />
        <main className="flex flex-col w-full">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ShoppingLayout;
