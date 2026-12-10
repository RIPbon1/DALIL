import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = { title: "About DALIL" };

export default function AboutPage() {
  return <AboutClient />;
}
