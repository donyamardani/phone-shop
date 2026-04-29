import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Navbare from "../Components/Navbare";

export default function Layout() {
  return (
    <>
      <Navbare/>
      <main className="min-h-svh pt-17.5">
        <Outlet />
      </main>
      
      <Footer/>
    </>
  );
}
