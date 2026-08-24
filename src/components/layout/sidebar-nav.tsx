"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAVIGATION, type NavSection } from "@/config/navigation";

function Brand() {
  return (
    <div className="flex items-center gap-2.5 px-5 py-5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary font-display text-base font-bold text-sidebar-primary-foreground">
        R
      </div>
      <div>
        <p className="font-display text-[15px] font-semibold leading-tight text-sidebar-foreground">
          Riseup
        </p>
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-sidebar-foreground/50">
          Rental Manager
        </p>
      </div>
    </div>
  );
}

function NavLinks({
  sections,
  onNavigate,
}: {
  sections: NavSection[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
      {sections.map((section) => (
        <div key={section.label}>
          <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45">
            {section.label}
          </p>
          <div className="space-y-0.5">
            {section.items.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0 opacity-80" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function SidebarNav({
  sections = NAVIGATION,
  onNavigate,
}: {
  sections?: NavSection[];
  onNavigate?: () => void;
}) {
  return <NavLinks sections={sections} onNavigate={onNavigate} />;
}

export function SidebarBrand() {
  return <Brand />;
}
