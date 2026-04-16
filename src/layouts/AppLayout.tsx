import React from "react";
import { Outlet } from "react-router-dom"; // ✅ FIXED
import { Header } from "../components/layout/Header";

export function AppLayout() {
  return (
    <div className="h-screen w-full max-w-md mx-auto bg-background flex flex-col overflow-hidden">
      
      <div className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </div>

      <Header /> {/* ✅ This is fine (inside router now) */}
      
    </div>
  );
}