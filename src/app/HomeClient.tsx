"use client";

import { useState, useEffect } from "react";
import type { HomeData } from "@/lib/977api-client";
import Header from "@/components/Header";
import AnimeGrid from "@/components/AnimeGrid";
import AnimeCard from "@/components/AnimeCard";
import Link from "next/link";

export default function HomeClient() {
  const [data, setData] = useState<HomeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/977/home")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
        <header className="sticky top-0 h-16 border-b border-[#1e1e2a] bg-[#0b0b0f]/80" />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <AnimeGrid anime={[]} loading={true} />
        </main>
      </div>
    );
  }

  const categories = data?.categories || [];
  const banners = data?.banners || [];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
      <Header />
      <main>
        {/* Hero section */}
        {banners.length > 0 && <HeroSection anime={banners[0]} />}

        <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-16 relative z-10">
          {/* All categories */}
          {categories.map((cat) => (
            <div key={cat.type_id} className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-b from-[#7c5cfc] to-[#a855f7]" />
                  <h2 className="text-lg font-bold">{cat.type_name}</h2>
                  <span className="text-xs text-[#6b6b7b]">({cat.list.length}部)</span>
                </div>
                <Link
                  href={`/type/${cat.type_id}`}
                  className="text-xs text-[#7c5cfc] hover:underline"
                >
                  查看全部 →
                </Link>
              </div>
              {cat.list.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {cat.list.map((a) => (
                    <AnimeCard key={a.hash} anime={a} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        <Footer />
      </main>
    </div>
  );
}

function HeroSection({ anime }: { anime: any }) {
  const title = anime.title || "";
  const imageUrl = anime.pic || "";

  return (
    <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt=""
          className="h-full w-full object-cover blur-sm scale-105 brightness-[0.3] saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/60 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 sm:px-6 pb-20">
        <div className="flex gap-6 items-end">
          <div className="hidden sm:block w-40 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10 -mb-16">
            <img src={imageUrl} alt={title} className="w-full aspect-[3/4] object-cover" />
          </div>
          <div className="flex-1 pb-2">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {anime.remarks && (
                <span className="rounded-full bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-0.5 border border-emerald-500/30">
                  {anime.remarks}
                </span>
              )}
              {anime.type_name && (
                <span className="rounded-full bg-[#7c5cfc]/20 text-[#7c5cfc] text-xs px-2.5 py-0.5 border border-[#7c5cfc]/30">
                  {anime.type_name}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold mb-3">{title}</h1>
            <div className="flex items-center gap-3">
              <Link
                href={`/anime/${anime.hash}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#7c5cfc] to-[#a855f7] px-5 py-2.5 text-sm font-semibold text-white hover:shadow-lg hover:shadow-[#7c5cfc]/20 transition-all"
              >
                查看详情
              </Link>
              <Link
                href={`/anime/${anime.hash}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                立即播放
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1e1e2a] py-8 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎬</span>
            <span className="font-bold text-gradient">AniPulse</span>
          </div>
          <p className="text-sm text-[#6b6b7b]">数据来源：977dm.com · 在线动漫资源采集</p>
          <p className="text-xs text-[#4a4a5a]">
            Inspired by{" "}
            <a
              href="https://github.com/predidit/Kazumi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7c5cfc] hover:underline"
            >
              Kazumi
            </a>
            {" · "}仅供个人学习使用
          </p>
        </div>
      </div>
    </footer>
  );
}
