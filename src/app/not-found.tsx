import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-28 text-center">
      <p className="text-6xl">🏜️</p>
      <h1 className="font-display mt-4 text-4xl font-semibold text-forest-800">Lost in the dunes? · ضللت الطريق؟</h1>
      <p className="mt-3 text-stone-600">This page doesn&apos;t exist. Let DALIL guide you back.</p>
      <Link href="/explore" className="mt-6 inline-flex rounded-full bg-forest-700 px-7 py-3 text-sm font-bold text-white hover:bg-forest-800">
        Explore Al Dhafra
      </Link>
    </div>
  );
}
