import type { Metadata } from "next";
import PassportView from "@/components/PassportView";

export const metadata: Metadata = { title: "My Al Dhafra Passport — DALIL" };

export default function PassportPage() {
  return <PassportView />;
}
