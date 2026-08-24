import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { FileText } from "lucide-react";

export const metadata: Metadata = { title: "Statements" };

export default function StatementsPage() {
  return (
    <div>
      <PageHeader title="Utility Statements" description="Generate and share monthly utility statements." />
      <EmptyState
        title="Statements coming soon"
        description="Group utility bills into monthly statements, generate PDFs and share via WhatsApp."
        icon={<FileText className="h-5 w-5" />}
      />
    </div>
  );
}
