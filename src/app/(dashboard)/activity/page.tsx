import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { History } from "lucide-react";

export const metadata: Metadata = { title: "Activity" };

export default function ActivityPage() {
  return (
    <div>
      <PageHeader title="Activity" description="Complete audit history of all system actions." />
      <EmptyState
        title="Activity log coming soon"
        description="Every payment, bill, notice and document change will be tracked here."
        icon={<History className="h-5 w-5" />}
      />
    </div>
  );
}
