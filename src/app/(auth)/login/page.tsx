import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/login-form";
import { PageLoading } from "@/components/shared/ui-kit";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to Riseup Rental Manager to manage your rental property, tenants, rent and utilities.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <LoginForm />
    </Suspense>
  );
}
