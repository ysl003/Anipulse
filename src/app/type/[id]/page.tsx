import { Suspense } from "react";
import CategoryClient from "./CategoryClient";

export default function CategoryPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
        <header className="sticky top-0 h-16 border-b border-[#1e1e2a] bg-[#0b0b0f]/80" />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="flex justify-center py-20">
            <div className="animate-spin h-8 w-8 border-2 border-[#7c5cfc] border-t-transparent rounded-full" />
          </div>
        </main>
      </div>
    }>
      <CategoryClient />
    </Suspense>
  );
}
