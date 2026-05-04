"use client";

import type { VodItem } from "@/lib/crawler";
import Link from "next/link";

interface AnimeCardProps {
  anime: VodItem;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  const title = anime.title;
  const imageUrl = anime.pic || "/placeholder.svg";

  return (
    <Link href={`/anime/${anime.hash}`} className="anime-card group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#14141c]">
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 225 318'%3E%3Crect fill='%2314141c' width='225' height='318'/%3E%3Ctext x='112' y='160' text-anchor='middle' fill='%236b6b7b' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
        {anime.remarks && (
          <div className="absolute top-2 left-2 rounded-full bg-black/60 backdrop-blur-sm px-2 py-0.5">
            <span className="text-[10px] text-white/80">{anime.remarks}</span>
          </div>
        )}
        <div className="absolute bottom-2 left-2 rounded-full bg-[#7c5cfc]/80 backdrop-blur-sm px-2 py-0.5">
          <span className="text-[10px] font-medium text-white">{anime.type_name || "番剧"}</span>
        </div>
      </div>
      <div className="mt-2.5">
        <h3 className="text-sm font-medium leading-tight text-[#f0f0f0] line-clamp-1 group-hover:text-[#7c5cfc] transition-colors">
          {title}
        </h3>
        {anime.type_name && (
          <p className="text-[11px] text-[#6b6b7b] mt-1 truncate">{anime.type_name}</p>
        )}
      </div>
    </Link>
  );
}
