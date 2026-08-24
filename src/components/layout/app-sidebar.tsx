"use client";

import { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { SidebarNav, SidebarBrand } from "./sidebar-nav";
import { cn } from "@/lib/utils";

async function handleSignOut(router: ReturnType<typeof useRouter>) {
  await fetch("/api/v1/auth/logout", { method: "POST" });
  router.push("/login");
}

function UserFooter({
  email,
  onSignOut,
}: {
  email: string;
  onSignOut: () => void;
}) {
  return (
    <div className="border-t border-sidebar-border px-4 py-4">
      <p className="truncate px-1 text-xs text-sidebar-foreground/60">{email}</p>
      <button
        onClick={onSignOut}
        className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
      >
        <LogOut className="h-4 w-4" />
        Sign out
      </button>
    </div>
  );
}

export function AppSidebar({ userEmail = "" }: { userEmail?: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();

  const signOut = () => handleSignOut(router);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <SidebarBrand />
        <SidebarNav />
        <UserFooter email={userEmail} onSignOut={signOut} />
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">
            R
          </div>
          <span className="font-display text-sm font-semibold">Riseup Rental Manager</span>
        </div>
        <button
          onClick={() => setDrawerOpen(true)}
          className="rounded-lg p-2 text-foreground hover:bg-accent"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/45"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col bg-sidebar">
            <div className="flex items-center justify-between pr-3">
              <SidebarBrand />
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-2 text-sidebar-foreground/70 hover:bg-sidebar-accent/60"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarNav onNavigate={() => setDrawerOpen(false)} />
            <UserFooter email={userEmail} onSignOut={signOut} />
          </aside>
        </div>
      ) : null}
    </>
  );
}

export function DashboardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("lg:pl-60", className)}>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</div>
    </div>
  );
}
