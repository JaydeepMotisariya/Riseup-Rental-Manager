import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Users } from "lucide-react";

export const metadata: Metadata = { title: "Tenants" };

export default function TenantsPage() {
  return (
    <div>
      <PageHeader title="Tenants" description="Manage tenant profiles, employment and documents." />
      <EmptyState
        title="Tenants coming soon"
        description="Tenant management will live here — profiles, leases, and all history."
        icon={<Users className="h-5 w-5" />}
      />
    </div>
  );
}
