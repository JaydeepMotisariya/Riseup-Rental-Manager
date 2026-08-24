import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Users, ArrowRight } from "lucide-react";
import {
  Card,
  PageHeader,
  Button,
  EmptyState,
} from "@/components/shared/ui-kit";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your rental: tenant, rent, utilities, balances and recent activity.",
};

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Your rental overview at a glance."
      />

      <EmptyState
        title="No active tenancy yet"
        description="Add a property and rental unit, then create a tenant to get started. Your dashboard will come to life with real data."
        icon={<Building2 className="h-5 w-5" />}
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/properties">
              <Button variant="secondary">
                <Building2 className="h-3.5 w-3.5" />
                Add property
              </Button>
            </Link>
            <Link href="/tenants">
              <Button>
                <Users className="h-3.5 w-3.5" />
                Add tenant
              </Button>
            </Link>
          </div>
        }
      />

      {/* Getting started guide */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            step: "1",
            title: "Add a property",
            description: "Create your property and rental unit (e.g. Basement Apartment).",
            href: "/properties",
          },
          {
            step: "2",
            title: "Add a tenant",
            description: "Create a tenant profile with their contact and employment details.",
            href: "/tenants",
          },
          {
            step: "3",
            title: "Create a lease",
            description: "Link the tenant to the unit with a lease, rent amount and start date.",
            href: "/tenants",
          },
        ].map((item) => (
          <Card key={item.step} className="p-5">
            <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {item.step}
            </div>
            <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
            <Link
              href={item.href}
              className="mt-3 flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              Get started <ArrowRight className="h-3 w-3" />
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
