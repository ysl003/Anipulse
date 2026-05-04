import { Suspense } from "react";
import AnimeDetailClient from "./AnimeDetailClient";

export default function AnimeDetailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
        <header className="sticky top-0 h-16 border-b border-[#1e1e2a] bg-[#0b0b0f]/80" />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="flex gap-8">
            <div className="w-64 shrink-0 aspect-[3/4] skeleton rounded-2xl" />
            <div className="flex-1 space-y-4">
              <div className="h-8 w-1/2 skeleton rounded" />
              <div className="h-4 w-1/3 skeleton rounded" />
              <div className="h-20 skeleton rounded" />
            </div>
          </div>
        </main>
      </div>
    }>
      <AnimeDetailClient />
    </Suspense>
  );
}
