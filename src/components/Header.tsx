"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/977api-client";

export default function Header() {
  const [query, setQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1e1e2a] bg-[#0b0b0f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Mobile menu button */}
        <button
          className="sm:hidden mr-2 text-[#6b6b7b] hover:text-white"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <span className="text-2xl">🎬</span>
          <span className="text-lg font-bold tracking-tight">
            <span className="text-gradient">AniPulse</span>
            <span className="ml-1 text-[#6b6b7b] text-sm font-normal">Web</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-1 overflow-x-auto flex-1 mx-4">
          <Link
            href="/"
            className={`text-sm px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              pathname === "/" ? "text-white bg-[#1e1e2a]" : "text-[#6b6b7b] hover:text-white"
            }`}
          >
            首页
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/type/${cat.id}`}
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                pathname === `/type/${cat.id}` ? "text-white bg-[#1e1e2a]" : "text-[#6b6b7b] hover:text-white"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} className="relative max-w-[200px] flex-1 sm:max-w-xs">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索番剧..."
              className="w-full rounded-xl border border-[#1e1e2a] bg-[#14141c] px-4 py-2 pl-10 text-sm text-[#f0f0f0] placeholder-[#6b6b7b] outline-none transition-all focus:border-[#7c5cfc] focus:ring-1 focus:ring-[#7c5cfc]/30"
            />
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b6b7b]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </form>
      </div>

      {/* Mobile menu */}
      {mobileMenu && (
        <div className="sm:hidden border-t border-[#1e1e2a] bg-[#0b0b0f] px-4 py-3">
          <div className="grid grid-cols-3 gap-2">
            <Link
              href="/"
              className={`text-sm px-3 py-2 rounded-lg text-center ${
                pathname === "/" ? "text-white bg-[#1e1e2a]" : "text-[#6b6b7b]"
              }`}
              onClick={() => setMobileMenu(false)}
            >
              首页
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/type/${cat.id}`}
                className={`text-sm px-3 py-2 rounded-lg text-center ${
                  pathname === `/type/${cat.id}` ? "text-white bg-[#1e1e2a]" : "text-[#6b6b7b]"
                }`}
                onClick={() => setMobileMenu(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
