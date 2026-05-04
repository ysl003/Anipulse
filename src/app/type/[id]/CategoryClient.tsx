"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import type { VodItem } from "@/lib/crawler";
import { CATEGORIES, getCategoryName } from "@/lib/977api-client";
import Header from "@/components/Header";
import AnimeGrid from "@/components/AnimeGrid";

export default function CategoryPage() {
  const params = useParams();
  const typeId = parseInt(params.id as string);
  const [list, setList] = useState<VodItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  const catName = getCategoryName(typeId);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/977/category?type=${typeId}&page=${page}`)
      .then((r) => r.json())
      .then((d) => {
        setList((prev) => (page === 1 ? d.list : [...prev, ...d.list]));
        setHasMore(d.list.length >= 36);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [typeId, page]);

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{catName}</h1>
          <div className="flex flex-wrap gap-2 mt-4">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`/type/${cat.id}`}
                className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                  cat.id === typeId
                    ? "bg-[#7c5cfc] border-[#7c5cfc] text-white"
                    : "border-[#1e1e2a] text-[#6b6b7b] hover:text-white hover:border-[#7c5cfc]"
                }`}
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>

        <AnimeGrid anime={list} loading={loading && list.length === 0} />

        {loading && list.length > 0 && (
          <div className="flex justify-center py-8">
            <div className="animate-spin h-6 w-6 border-2 border-[#7c5cfc] border-t-transparent rounded-full" />
          </div>
        )}

        {hasMore && !loading && (
          <div className="flex justify-center py-8">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-6 py-2.5 rounded-xl bg-[#1e1e2a] text-sm text-[#f0f0f0] hover:bg-[#2a2a3a] transition-colors"
            >
              加载更多
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
