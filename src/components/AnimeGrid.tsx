"use client";

import type { VodItem } from "@/lib/crawler";
import AnimeCard from "./AnimeCard";

interface AnimeGridProps {
  anime: VodItem[];
  loading?: boolean;
  title?: string;
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i}>
          <div className="aspect-[3/4] skeleton rounded-xl" />
          <div className="mt-2.5 space-y-1.5">
            <div className="h-4 w-3/4 skeleton rounded" />
            <div className="h-3 w-1/2 skeleton rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnimeGrid({ anime, loading, title }: AnimeGridProps) {
  if (loading) return <SkeletonGrid />;

  if (!anime || anime.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-4xl mb-4">📭</span>
        <p className="text-lg font-medium text-[#6b6b7b]">没有找到番剧</p>
        <p className="text-sm text-[#4a4a5a] mt-1">换个分类或关键词试试？</p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <div className="flex items-center gap-2 mb-6">
          <div className="h-5 w-1 rounded-full bg-gradient-to-b from-[#7c5cfc] to-[#a855f7]" />
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {anime.map((a) => (
          <AnimeCard key={a.hash} anime={a} />
        ))}
      </div>
    </div>
  );
}
