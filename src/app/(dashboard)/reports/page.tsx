import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { BarChart3 } from "lucide-react";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" description="Financial summaries and rental income reports." />
      <EmptyState
        title="Reports coming soon"
        description="Annual rent income, utility recovery, expense and outstanding balance reports for accounting."
        icon={<BarChart3 className="h-5 w-5" />}
      />
    </div>
  );
}
