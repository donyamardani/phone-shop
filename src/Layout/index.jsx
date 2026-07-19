import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Navbare from "../Components/Navbare";

export default function Layout() {
  return (
    <div dir="rtl" className="text-right font-[Vazirmatn] bg-[#FBFAF7] min-h-svh flex flex-col">
      <Navbare />
      <main className="min-h-svh pt-16 sm:pt-17.5 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}