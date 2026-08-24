import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Settings } from "lucide-react";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Configure your profile, payment accounts and utility defaults." />
      <EmptyState
        title="Settings coming soon"
        description="Manage your landlord profile, bank accounts, utility types and default percentages."
        icon={<Settings className="h-5 w-5" />}
      />
    </div>
  );
}
