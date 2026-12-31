import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import TopNav from "../components/TopNav";
import MobileBottomNav from "../components/MobileBottomNav";
import BackToTop from "../components/BackToTop";
import Footer from "../components/Footer";
import SidebarResizeHandle, { DEFAULT_WIDTH } from "../components/SidebarResizeHandle";
import useScrollPosition from "../hooks/useScrollPosition";

const MainLayout = () => {
  useScrollPosition();

  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = Number(localStorage.getItem("sidebarWidth"));
    return saved >= 240 && saved <= 480 ? saved : DEFAULT_WIDTH;
  });

  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-[var(--sidebar-w)_6px_1fr] bg-ink text-mist"
      style={{ "--sidebar-w": `${sidebarWidth}px` }}
    >
      <Sidebar />
      <SidebarResizeHandle onResize={setSidebarWidth} />
      {/* le padding, après le footer, laisse la place à la barre fixe sur mobile */}
      <div className="min-w-0 flex flex-col min-h-screen pb-[var(--bottom-nav-h)] lg:pb-0">
        <MobileHeader />
        <TopNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <BackToTop />
        <Footer />
        <MobileBottomNav />
      </div>
    </div>
  );
};

export default MainLayout;
