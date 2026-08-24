import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { FolderOpen } from "lucide-react";

export const metadata: Metadata = { title: "Documents" };

export default function DocumentsPage() {
  return (
    <div>
      <PageHeader title="Documents" description="Centralized document library for leases, receipts and more." />
      <EmptyState
        title="Documents coming soon"
        description="Upload and organize leases, utility bills, identification and all property documents securely."
        icon={<FolderOpen className="h-5 w-5" />}
      />
    </div>
  );
}
