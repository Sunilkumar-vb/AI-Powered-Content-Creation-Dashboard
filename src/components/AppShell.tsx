import type { ReactNode } from "react";
import { Navigate } from "@tanstack/react-router";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { useStore } from "@/lib/store";
import { Toaster } from "@/components/ui/sonner";

export function AppShell({ children, title }: { children: ReactNode; title?: string }) {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" />;
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center gap-3 border-b bg-card/50 backdrop-blur px-4 sticky top-0 z-10">
            <SidebarTrigger />
            <h1 className="font-semibold text-sm">{title}</h1>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
