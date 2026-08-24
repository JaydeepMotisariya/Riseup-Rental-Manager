import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/shared/ui-kit";
import { Megaphone } from "lucide-react";

export const metadata: Metadata = { title: "Notices" };

export default function NoticesPage() {
  return (
    <div>
      <PageHeader title="Notices" description="Create and share tenant notices." />
      <EmptyState
        title="Notices coming soon"
        description="Compose and send notices for rent, utilities, maintenance and more — shareable via WhatsApp."
        icon={<Megaphone className="h-5 w-5" />}
      />
    </div>
  );
}
