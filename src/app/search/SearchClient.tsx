"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { VodItem } from "@/lib/crawler";
import Header from "@/components/Header";
import AnimeGrid from "@/components/AnimeGrid";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<VodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setSearched(false);
    fetch(`/api/977/search?q=${encodeURIComponent(query)}`)
      .then((r) => {
        if (!r.ok) throw new Error("Search unavailable");
        return r.json();
      })
      .then((d) => {
        setResults(d.list || []);
      })
      .catch(() => {
        setResults([]);
      })
      .finally(() => {
        setLoading(false);
        setSearched(true);
      });
  }, [query]);

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {query && (
          <p className="text-sm text-[#6b6b7b] mb-6">
            搜索 &ldquo;{query}&rdquo;
            {!loading && ` 共 ${results.length} 个结果`}
          </p>
        )}
        {!query ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-4xl mb-4">🔍</span>
            <p className="text-lg text-[#6b6b7b]">输入关键词搜索番剧</p>
          </div>
        ) : (
          <AnimeGrid anime={results} loading={loading} />
        )}
        {searched && !loading && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-4xl mb-4">😕</span>
            <p className="text-lg text-[#6b6b7b]">没有找到 &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-[#4a4a5a] mt-1">换个关键词试试？</p>
          </div>
        )}
      </main>
    </div>
  );
}
