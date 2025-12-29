import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import AnimatedMenu from "./AnimatedMenu";
import { Outlet } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
export default function AppLayout() {
  const isMobile = useIsMobile();
  return <SidebarProvider>
      <div className="min-h-screen flex w-full relative">
        {!isMobile && <AppSidebar />}
        {isMobile && <AnimatedMenu />}
        <main className="flex-1 p-4 md:p-6 overflow-auto bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>;
}
