import { redirect } from "next/navigation";

// Root page redirects to dashboard; middleware will further redirect to /login
// if the user is not authenticated.
export default function RootPage() {
  redirect("/dashboard");
}
