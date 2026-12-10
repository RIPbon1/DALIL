import type { Metadata } from "next";
import ImpactDashboard from "@/components/ImpactDashboard";

export const metadata: Metadata = { title: "Economic Impact Dashboard — DALIL" };

export default function ImpactPage() {
  return <ImpactDashboard />;
}
