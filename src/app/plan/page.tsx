import type { Metadata } from "next";
import PlanClient from "@/components/PlanClient";

export const metadata: Metadata = { title: "Plan my trip — DALIL" };

export default function PlanPage() {
  return <PlanClient />;
}
