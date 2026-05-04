"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useSearchParams } from "next/navigation";
import type { PlayInfo } from "@/lib/crawler";
import Header from "@/components/Header";
import Link from "next/link";
import Script from "next/script";

function VideoPlayer({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<any>(null);
  const [showHls, setShowHls] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!videoRef.current || !src) return;
    const video = videoRef.current;
    const isHls = src.includes(".m3u8");

    if (!isHls) {
      video.src = src;
      setReady(true);
      return;
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      setReady(true);
      return;
    }

    const win = window as any;
    if (win.Hls && win.Hls.isSupported()) {
      const hls = new win.Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(win.Hls.Events.MANIFEST_PARSED, () => setReady(true));
      hlsRef.current = hls;
    } else {
      setShowHls(true);
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [src]);

  return (
    <>
      {showHls && (
        <Script
          src="https://cdn.jsdelivr.net/npm/hls.js@latest"
          strategy="afterInteractive"
          onLoad={() => {
            const win = window as any;
            const video = videoRef.current;
            if (!win.Hls || !video || !src) return;
            if (win.Hls.isSupported()) {
              const hls = new win.Hls();
              hls.loadSource(src);
              hls.attachMedia(video);
              hls.on(win.Hls.Events.MANIFEST_PARSED, () => setReady(true));
              hlsRef.current = hls;
            }
          }}
        />
      )}
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          controls
          autoPlay
          playsInline
          poster={poster}
        />
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <div className="animate-spin h-8 w-8 border-2 border-[#7c5cfc] border-t-transparent rounded-full" />
          </div>
        )}
      </div>
    </>
  );
}

export default function WatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const hash = params.id as string;
  const sid = parseInt(searchParams.get("sid") || "2");
  const nid = parseInt(searchParams.get("nid") || "1");

  const [playInfo, setPlayInfo] = useState<PlayInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentSid, setCurrentSid] = useState(sid);
  const [currentNid, setCurrentNid] = useState(nid);
  const [videoKey, setVideoKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");
    setVideoKey((k) => k + 1);
    fetch(`/api/977/play?hash=${encodeURIComponent(hash)}&sid=${currentSid}&nid=${currentNid}`)
      .then((r) => r.json())
      .then((d) => {
        if (!d || !d.video_url) {
          setError("获取播放地址失败");
          return;
        }
        setPlayInfo(d);
      })
      .catch(() => setError("加载失败"))
      .finally(() => setLoading(false));
  }, [hash, currentSid, currentNid]);

  const lines = playInfo?.episodes
    ? [...new Set(playInfo.episodes.map((e) => e.sid))]
    : [];
  const episodes = playInfo?.episodes || [];
  const currentEpisodes = episodes.filter((e) => e.sid === currentSid);
  const currentEp = currentEpisodes.find((e) => e.nid === currentNid);

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-[#f0f0f0]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
        <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden mb-6">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="animate-spin h-8 w-8 border-2 border-[#7c5cfc] border-t-transparent rounded-full" />
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-center p-8">
              <p className="text-red-400 text-lg mb-2">⚠️ {error}</p>
              <p className="text-[#6b6b7b] text-sm">试试切换其他线路或剧集</p>
            </div>
          )}
          {!loading && !error && playInfo?.video_url && (
            <VideoPlayer key={videoKey} src={playInfo.video_url} poster={playInfo.pic || undefined} />
          )}
          {!loading && !error && !playInfo?.video_url && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-center p-8">
              <p className="text-[#6b6b7b] mb-2">暂无可用播放源</p>
              <p className="text-[#4a4a5a] text-sm">请尝试其他线路</p>
            </div>
          )}
        </div>

        {playInfo && (
          <div className="mb-6">
            <h1 className="text-xl font-bold mb-1">
              {playInfo.title}
              {currentEp?.name && (
                <span className="text-base text-[#6b6b7b] font-normal ml-2">
                  - {currentEp.name}
                </span>
              )}
            </h1>
            <div className="flex items-center gap-2 text-sm text-[#6b6b7b]">
              <span>线路：{playInfo.line_name || `线路${currentSid}`}</span>
              <Link href={`/anime/${hash}`} className="text-[#7c5cfc] hover:underline ml-2">
                返回详情
              </Link>
            </div>
          </div>
        )}

        {lines.length > 1 && (
          <div className="mb-6">
            <h3 className="text-xs text-[#6b6b7b] uppercase tracking-wider mb-2">切换线路</h3>
            <div className="flex flex-wrap gap-2">
              {lines.map((lineSid) => {
                const lineEpisodes = episodes.filter((e) => e.sid === lineSid);
                return (
                  <button
                    key={lineSid}
                    onClick={() => { setCurrentSid(lineSid); setCurrentNid(lineEpisodes[0]?.nid || 1); }}
                    className={`text-sm px-4 py-2 rounded-lg border transition-colors ${
                      currentSid === lineSid
                        ? "bg-[#7c5cfc] border-[#7c5cfc] text-white"
                        : "border-[#1e1e2a] text-[#6b6b7b] hover:text-white"
                    }`}
                  >
                    线路{lineSid} ({lineEpisodes.length})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentEpisodes.length > 1 && (
          <div>
            <h3 className="text-xs text-[#6b6b7b] uppercase tracking-wider mb-2">
              选集（{currentEpisodes.length}集）
            </h3>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-2">
              {currentEpisodes.map((ep) => (
                <button
                  key={ep.nid}
                  onClick={() => setCurrentNid(ep.nid)}
                  className={`px-3 py-2 text-center text-sm rounded-lg border transition-colors ${
                    currentNid === ep.nid
                      ? "bg-[#7c5cfc] border-[#7c5cfc] text-white"
                      : "bg-[#14141c] border-[#1e1e2a] hover:bg-[#7c5cfc]/20 hover:border-[#7c5cfc]/50 text-[#b0b0c0] hover:text-white"
                  }`}
                >
                  {ep.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
