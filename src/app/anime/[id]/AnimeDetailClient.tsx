"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import type { VodItem } from "@/lib/crawler";
import Header from "@/components/Header";
import Link from "next/link";

export default function AnimeDetailPage() {
  const params = useParams();
  const hash = params.id as string;
  const [detail, setDetail] = useState<VodItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeLine, setActiveLine] = useState<number | null>(null);

  useEffect(() => {
    if (!hash) return;
    setLoading(true);
    fetch(`/api/977/detail?hash=${encodeURIComponent(hash)}`)
      .then((r) => r.json())
      .then((d) => {
        setDetail(d);
        if (d?.lines && d.lines.length > 0) {
          setActiveLine(d.lines[0].sid);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [hash]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
        <Header />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="flex gap-8">
            <div className="w-64 shrink-0 aspect-[3/4] skeleton rounded-2xl" />
            <div className="flex-1 space-y-4">
              <div className="h-8 w-1/2 skeleton rounded" />
              <div className="h-4 w-1/3 skeleton rounded" />
              <div className="h-20 skeleton rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
        <Header />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 text-center">
          <p className="text-[#6b6b7b]">未找到该番剧</p>
          <Link href="/" className="text-[#7c5cfc] hover:underline mt-2 inline-block">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const episodesForLine = detail.episodes?.filter((e) => e.sid === activeLine) || [];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
      <Header />
      <main>
        {/* Header section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={detail.pic}
              alt=""
              className="h-full w-full object-cover blur-xl scale-105 brightness-[0.2] saturate-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0f] via-[#0b0b0f]/80 to-transparent" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
              <div className="w-40 sm:w-56 shrink-0 mx-auto sm:mx-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={detail.pic}
                  alt={detail.title}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold mb-3">{detail.title}</h1>
                <div className="flex flex-wrap gap-2 mb-4">
                  {detail.type_name && (
                    <span className="rounded-full bg-[#7c5cfc]/20 text-[#7c5cfc] text-xs px-2.5 py-0.5 border border-[#7c5cfc]/30">
                      {detail.type_name}
                    </span>
                  )}
                  {detail.remarks && (
                    <span className="rounded-full bg-emerald-500/20 text-emerald-400 text-xs px-2.5 py-0.5 border border-emerald-500/30">
                      {detail.remarks}
                    </span>
                  )}
                  {detail.area && (
                    <span className="rounded-full bg-blue-500/20 text-blue-400 text-xs px-2.5 py-0.5 border border-blue-500/30">
                      {detail.area}
                    </span>
                  )}
                  {detail.year && (
                    <span className="rounded-full bg-amber-500/20 text-amber-400 text-xs px-2.5 py-0.5 border border-amber-500/30">
                      {detail.year}
                    </span>
                  )}
                </div>
                {(detail.director || detail.actor) && (
                  <div className="text-sm text-[#b0b0c0] mb-3 space-y-1">
                    {detail.director && <p>导演：{detail.director}</p>}
                    {detail.actor && <p>声优：{detail.actor}</p>}
                  </div>
                )}
                <div className="flex items-center gap-3 mt-4">
                  {episodesForLine.length > 0 && (
                    <Link
                      href={`/watch/${detail.hash}?sid=${activeLine}&nid=${episodesForLine[0].nid}`}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#7c5cfc] to-[#a855f7] px-5 py-2.5 text-sm font-semibold text-white hover:shadow-lg hover:shadow-[#7c5cfc]/20 transition-all"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      立即播放
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content & Episodes */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          {/* Synopsis */}
          {detail.content && (
            <div className="mb-8">
              <h3 className="font-bold text-sm text-[#6b6b7b] uppercase tracking-wider mb-3">简介</h3>
              <p className="text-sm text-[#b0b0c0] leading-relaxed">{detail.content}</p>
            </div>
          )}

          {/* Play lines (tabs) */}
          {detail.lines && detail.lines.length > 0 && (
            <div className="mb-6">
              <h3 className="font-bold text-sm text-[#6b6b7b] uppercase tracking-wider mb-3">播放线路</h3>
              <div className="flex flex-wrap gap-2">
                {detail.lines.map((line) => (
                  <button
                    key={line.sid}
                    onClick={() => setActiveLine(line.sid)}
                    className={`text-sm px-4 py-2 rounded-lg border transition-colors ${
                      activeLine === line.sid
                        ? "bg-[#7c5cfc] border-[#7c5cfc] text-white"
                        : "border-[#1e1e2a] text-[#6b6b7b] hover:text-white"
                    }`}
                  >
                    {line.name} ({line.count})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Episode list */}
          {episodesForLine.length > 0 && (
            <div>
              <h3 className="font-bold text-sm text-[#6b6b7b] uppercase tracking-wider mb-3">
                选集（{episodesForLine.length}集）
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
                {episodesForLine.map((ep) => (
                  <Link
                    key={`${ep.sid}-${ep.nid}`}
                    href={`/watch/${detail.hash}?sid=${ep.sid}&nid=${ep.nid}`}
                    className="px-3 py-2 text-center text-sm rounded-lg bg-[#14141c] border border-[#1e1e2a] hover:bg-[#7c5cfc]/20 hover:border-[#7c5cfc]/50 transition-colors text-[#b0b0c0] hover:text-white"
                  >
                    {ep.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
