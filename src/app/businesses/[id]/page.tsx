import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BusinessDetail from "@/components/BusinessDetail";
import { businesses, getBusiness } from "@/data/businesses";

export function generateStaticParams() {
  return businesses.map((b) => ({ id: b.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const b = getBusiness(id);
  return { title: b ? `${b.name.en} — DALIL` : "DALIL" };
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!getBusiness(id)) notFound();
  return <BusinessDetail id={id} />;
}
