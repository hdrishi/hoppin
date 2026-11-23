import { Suspense } from "react";
import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
import Dashboard from "./dashboard/page";

export default async function HomePage() {
  return <Dashboard />;
}
