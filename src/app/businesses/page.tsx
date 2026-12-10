import type { Metadata } from "next";
import BusinessesClient from "@/components/BusinessesClient";

export const metadata: Metadata = { title: "Local Businesses — DALIL" };

export default function BusinessesPage() {
  return <BusinessesClient />;
}
