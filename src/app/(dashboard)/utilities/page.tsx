import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Zap } from "lucide-react";

export const metadata: Metadata = { title: "Utilities" };

export default function UtilitiesPage() {
  return (
    <div>
      <PageHeader title="Utilities" description="Add utility bills and calculate tenant shares automatically." />
      <EmptyState
        title="Utilities coming soon"
        description="Enter electricity, gas and water bills. The system calculates tenant percentages automatically."
        icon={<Zap className="h-5 w-5" />}
      />
    </div>
  );
}
