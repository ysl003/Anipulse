// Client-side API calls for 977 data
import type { VodItem, PlayInfo } from "./crawler";

export interface HomeData {
  banners: VodItem[];
  categories: { type_id: number; type_name: string; list: VodItem[] }[];
}

export async function fetchHome(): Promise<HomeData> {
  const res = await fetch("/api/977/home");
  return res.json();
}

export async function fetchCategory(typeId: number, page: number = 1): Promise<{ list: VodItem[]; total: number }> {
  const res = await fetch(`/api/977/category?type=${typeId}&page=${page}`);
  return res.json();
}

export async function fetchDetail(hash: string): Promise<VodItem | null> {
  const res = await fetch(`/api/977/detail?hash=${encodeURIComponent(hash)}`);
  return res.json();
}

export async function fetchPlay(hash: string, sid: number, nid: number): Promise<PlayInfo | null> {
  const res = await fetch(`/api/977/play?hash=${encodeURIComponent(hash)}&sid=${sid}&nid=${nid}`);
  return res.json();
}

export async function fetchSearch(keyword: string, page: number = 1): Promise<{ list: VodItem[]; total: number }> {
  const res = await fetch(`/api/977/search?q=${encodeURIComponent(keyword)}&page=${page}`);
  if (!res.ok) return { list: [], total: 0 };
  return res.json();
}

export const CATEGORIES = [
  { id: 1, name: "日漫" },
  { id: 2, name: "国漫" },
  { id: 5, name: "动画" },
  { id: 24, name: "剧场版" },
  { id: 4, name: "特摄" },
  { id: 3, name: "美漫" },
];

export function getCategoryName(id: number): string {
  return CATEGORIES.find(c => c.id === id)?.name || "全部";
}
