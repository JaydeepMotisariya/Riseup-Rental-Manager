import {
  BarChart3,
  Building2,
  FileText,
  FolderOpen,
  History,
  LayoutDashboard,
  Megaphone,
  Receipt,
  Settings,
  Users,
  Wallet,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAVIGATION: NavSection[] = [
  {
    label: "Overview",
    items: [{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Portfolio",
    items: [
      { href: "/properties", label: "Properties", icon: Building2 },
      { href: "/tenants", label: "Tenants", icon: Users },
    ],
  },
  {
    label: "Money",
    items: [
      { href: "/rent", label: "Rent", icon: Wallet },
      { href: "/utilities", label: "Utilities", icon: Zap },
      { href: "/statements", label: "Statements", icon: FileText },
      { href: "/expenses", label: "Expenses", icon: Receipt },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/notices", label: "Notices", icon: Megaphone },
      { href: "/maintenance", label: "Maintenance", icon: Wrench },
      { href: "/documents", label: "Documents", icon: FolderOpen },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/reports", label: "Reports", icon: BarChart3 },
      { href: "/activity", label: "Activity", icon: History },
    ],
  },
  {
    label: "System",
    items: [{ href: "/settings", label: "Settings", icon: Settings }],
  },
];
