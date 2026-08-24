import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Wallet } from "lucide-react";

export const metadata: Metadata = { title: "Rent" };

export default function RentPage() {
  return (
    <div>
      <PageHeader title="Rent" description="Track rent charges, payments and outstanding balances." />
      <EmptyState
        title="Rent tracking coming soon"
        description="Monthly rent schedules, payment recording and ledger will be built here."
        icon={<Wallet className="h-5 w-5" />}
      />
    </div>
  );
}
