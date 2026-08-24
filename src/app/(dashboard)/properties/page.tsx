import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Building2 } from "lucide-react";

export const metadata: Metadata = { title: "Properties" };

export default function PropertiesPage() {
  return (
    <div>
      <PageHeader title="Properties" description="Manage your properties and rental units." />
      <EmptyState
        title="Properties coming soon"
        description="Add properties and rental units. The architecture is ready — business functionality will be built here."
        icon={<Building2 className="h-5 w-5" />}
      />
    </div>
  );
}
