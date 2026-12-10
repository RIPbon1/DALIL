import type { Metadata } from "next";
import ExploreClient from "@/components/ExploreClient";

export const metadata: Metadata = { title: "Explore Al Dhafra — DALIL" };

export default function ExplorePage() {
  return <ExploreClient />;
}
