import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Receipt } from "lucide-react";

export const metadata: Metadata = { title: "Expenses" };

export default function ExpensesPage() {
  return (
    <div>
      <PageHeader title="Expenses" description="Track property-related expenses by category." />
      <EmptyState
        title="Expenses coming soon"
        description="Record maintenance, repairs, insurance and other property expenses here."
        icon={<Receipt className="h-5 w-5" />}
      />
    </div>
  );
}
