import type { Metadata } from "next";
import CheckInFlow from "@/components/CheckInFlow";

export const metadata: Metadata = { title: "Check in — DALIL" };

export default async function CheckInPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <CheckInFlow code={decodeURIComponent(code)} />;
}
