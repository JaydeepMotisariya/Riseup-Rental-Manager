import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Wrench } from "lucide-react";

export const metadata: Metadata = { title: "Maintenance" };

export default function MaintenancePage() {
  return (
    <div>
      <PageHeader title="Maintenance" description="Track repairs, contractors and maintenance history." />
      <EmptyState
        title="Maintenance coming soon"
        description="Log maintenance issues, schedule contractors, track costs and attach photos."
        icon={<Wrench className="h-5 w-5" />}
      />
    </div>
  );
}
