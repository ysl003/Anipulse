import { JSDOM } from "jsdom";

const BASE = "https://www.977dm.com";
const CDN = "https://as.cfhls.top";

export interface VodItem {
  hash: string;
  title: string;
  pic: string;
  type_id: number;
  type_name: string;
  year: string;
  area: string;
  language: string;
  remarks: string;
  actor: string;
  director: string;
  content: string;
  score: string;
  hits: number;
  update_time: string;
  episodes?: Episode[];
  lines?: PlayLine[];
}

export interface Episode {
  name: string;
  sid: number;
  nid: number;
  url: string;
}

export interface PlayLine {
  sid: number;
  name: string;
  count: number;
}

export interface PlayInfo {
  hash: string;
  title: string;
  pic: string;
  sid: number;
  nid: number;
  line_name: string;
  ep_name: string;
  video_url: string;
  episodes: Episode[];
}

const CATEGORY_MAP: Record<number, string> = {
  1: "日漫", 2: "国漫", 5: "动画", 24: "剧场版", 4: "特摄", 3: "美漫",
};

async function fetchPage(url: string): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://www.977dm.com/",
      },
    } as RequestInit);
    return res.text();
  } finally {
    clearTimeout(timeout);
  }
}

function extractVodHash(url: string): string {
  const m = url.match(/\/anime\/([a-f0-9]{24})\.html/);
  return m ? m[1] : "";
}

function normalizePic(pic: string): string {
  if (!pic) return "";
  if (pic.startsWith("http")) return pic;
  if (pic.startsWith("mac://")) return pic.replace("mac://", CDN + "/");
  return CDN + (pic.startsWith("/") ? "" : "/") + pic;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function attr(el: any, name: string): string {
  if (!el || !el.getAttribute) return "";
  return el.getAttribute(name) || "";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function text(el: any): string {
  if (!el) return "";
  return el.textContent ? ("" + el.textContent).trim() : "";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function qsa(el: any, sel: string): any[] {
  if (!el || !el.querySelectorAll) return [];
  return Array.from(el.querySelectorAll(sel));
}

export async function getCategoryList(
  typeId: number,
  page: number = 1
): Promise<{ list: VodItem[]; total: number }> {
  const url = `${BASE}/type/${typeId}.html${page > 1 ? "?page=" + page : ""}`;
  const html = await fetchPage(url);
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const items: VodItem[] = [];
  const anchors = qsa(doc, 'a[href^="/anime/"]');
  const seen = new Set<string>();

  for (const el of anchors) {
    const href = attr(el, "href");
    const hash = extractVodHash(href);
    if (!hash || seen.has(hash)) continue;
    seen.add(hash);

    const title = attr(el, "title") || text(el);
    const pic = attr(el, "data-original");

    const spans = qsa(el, "b, span");
    let remarks = "";
    for (const s of spans) {
      const cls = s.className || "";
      if (cls.includes("Ddf")) {
        remarks = text(s);
      }
    }

    if (title && title.length > 0) {
      items.push({
        hash,
        title: title.replace(/\s+/g, " ").trim(),
        pic: normalizePic(pic),
        type_id: typeId,
        type_name: CATEGORY_MAP[typeId] || "",
        year: "",
        area: "",
        language: "",
        remarks,
        actor: "",
        director: "",
        content: "",
        score: "",
        hits: 0,
        update_time: "",
      });
    }
  }

  return { list: items, total: items.length };
}

export async function getVodDetail(hash: string): Promise<VodItem | null> {
  const html = await fetchPage(`${BASE}/anime/${hash}.html`);
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const title = text(doc.querySelector("h1.title"));
  if (!title) return null;

  const pic = attr(doc.querySelector('img[data-original*="upload"]'), "data-original") ||
    attr(doc.querySelector('img[src*="upload"]'), "src");

  const content = text(doc.querySelector(".detail-sketch")) ||
    text(doc.querySelector(".detail-content")) || "";

  let year = "", area = "", language = "", remarks = "", actor = "", director = "";

  const allPs = qsa(doc, "p.data, p.data span, .data");
  const allText = allPs.map((p: any) => text(p)).join(" / ");

  const mArea = allText.match(/地区：([^\s/]+)/);
  if (mArea) area = mArea[1];

  const mYear = allText.match(/年份：(\d{4})/);
  if (mYear) year = mYear[1];

  const mRemarks = allText.match(/状态：([^\s/]+)/);
  if (mRemarks) remarks = mRemarks[1];

  const mDir = allText.match(/导演：([^\s/]+)/);
  if (mDir) director = mDir[1];

  const mActor = allText.match(/(?:声优|主演)：([^\s/]+)/);
  if (mActor) actor = mActor[1];

  const mLang = allText.match(/语言：([^\s/]+)/);
  if (mLang) language = mLang[1];

  // Extract episodes & lines
  const episodes: Episode[] = [];
  const lines: PlayLine[] = [];

  // Channel names from tabs
  const channelEls = qsa(doc, ".play-channel-items a.play-channel-item, .channel-tab li a");
  const lineNames: string[] = [];
  for (const a of channelEls) {
    lineNames.push(text(a));
  }

  // Playlist tab panes
  const tabPanes = qsa(doc, ".tab-pane, .play-content");
  for (let idx = 0; idx < tabPanes.length; idx++) {
    const tab = tabPanes[idx];
    const sidBase = idx + 1;
    const lineName = lineNames[idx] || `线路${sidBase}`;
    const playLinks = qsa(tab, "a[href*='/play/']:not([href='#'])");

    for (const a of playLinks) {
      const href = attr(a, "href");
      const epName = text(a);
      if (href && epName) {
        const parts = href.match(/\/play\/(\d+)\/(\d+)\.html/);
        episodes.push({
          name: epName,
          sid: parts ? parseInt(parts[1]) : sidBase,
          nid: parts ? parseInt(parts[2]) : playLinks.length,
          url: href,
        });
      }
    }

    if (playLinks.length > 0) {
      const first = playLinks[0];
      const href = attr(first, "href");
      const parts = href.match(/\/play\/(\d+)\//);
      const realSid = parts ? parseInt(parts[1]) : sidBase;
      lines.push({ sid: realSid, name: lineName, count: playLinks.length });
    }
  }

  // If no tabPanes found, try the lateral approach
  if (tabPanes.length === 0) {
    const allPlayLinks = qsa(doc, "a[href*='/play/']:not([href='#'])");
    const grouped: Record<number, { name: string; href: string }[]> = {};
    for (const a of allPlayLinks) {
      const href = attr(a, "href");
      const parts = href.match(/\/play\/(\d+)\/(\d+)\.html/);
      if (parts) {
        const sid = parseInt(parts[1]);
        const epName = text(a);
        if (!grouped[sid]) grouped[sid] = [];
        grouped[sid].push({ name: epName, href });
      }
    }
    let lineIdx = 0;
    for (const sidStr of Object.keys(grouped)) {
      const sid = parseInt(sidStr);
      const eps = grouped[sid];
      const lineName = lineNames[lineIdx] || `线路${lineIdx + 1}`;
      lines.push({ sid, name: lineName, count: eps.length });
      eps.forEach((ep, i) => {
        episodes.push({
          name: ep.name || `第${i + 1}集`,
          sid,
          nid: i + 1,
          url: ep.href,
        });
      });
      lineIdx++;
    }
  }

  return {
    hash,
    title,
    pic: normalizePic(pic),
    type_id: 0,
    type_name: "",
    year,
    area,
    language,
    remarks,
    actor,
    director,
    content,
    score: "",
    hits: 0,
    update_time: "",
    episodes,
    lines,
  };
}

export async function getPlayInfo(
  hash: string,
  sid: number,
  nid: number
): Promise<PlayInfo | null> {
  const html = await fetchPage(`${BASE}/anime/${hash}/play/${sid}/${nid}.html`);
  const marker = "player_aaaa=";
  const startIdx = html.indexOf(marker);
  if (startIdx < 0) return null;
  const jsonStart = startIdx + marker.length;
  // Brace matching with string-aware parsing
  let depth = 0, inStr = false, escaped = false, endIdx = jsonStart;
  for (let i = jsonStart; i < html.length; i++) {
    const c = html[i];
    if (escaped) { escaped = false; continue; }
    if (c === '\\' && inStr) { escaped = true; continue; }
    if (c === '"') { inStr = !inStr; continue; }
    if (!inStr) {
      if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (depth === 0) { endIdx = i + 1; break; }
      }
    }
  }
  const jsonStr = html.substring(jsonStart, endIdx);
  if (!jsonStr) return null;

  try {
    const data = JSON.parse(jsonStr);
    let rawUrl = data.url || "";
    let videoUrl = rawUrl;
    if (rawUrl.includes("%")) {
      videoUrl = decodeURIComponent(rawUrl);
    }

    const title = data.vod_data?.vod_name || "";
    let pic = data.vod_data?.vod_pic || "";

    const detail = await getVodDetail(hash);

    return {
      hash,
      title,
      pic: normalizePic(pic),
      sid,
      nid,
      line_name: data.from || "",
      ep_name: data.note || "",
      video_url: videoUrl,
      episodes: detail?.episodes || [],
    };
  } catch (e) {
    console.error("Failed to parse play info:", e);
    return null;
  }
}

export async function searchVod(
  keyword: string,
  page: number = 1
): Promise<{ list: VodItem[]; total: number }> {
  const url = `${BASE}/search/${encodeURIComponent(keyword)}-------------.html${
    page > 1 ? "?page=" + page : ""
  }`;
  const html = await fetchPage(url);
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const items: VodItem[] = [];
  const anchors = qsa(doc, 'a[href^="/anime/"][title]');
  const seen = new Set<string>();

  for (const el of anchors) {
    const href = attr(el, "href");
    const hash = extractVodHash(href);
    if (!hash || seen.has(hash)) continue;
    seen.add(hash);

    const title = attr(el, "title") || "";
    const pic = attr(el, "data-original");

    if (title) {
      items.push({
        hash,
        title: title.replace(/\s+/g, " ").trim(),
        pic: normalizePic(pic),
        type_id: 0,
        type_name: "",
        year: "",
        area: "",
        language: "",
        remarks: "",
        actor: "",
        director: "",
        content: "",
        score: "",
        hits: 0,
        update_time: "",
      });
    }
  }

  return { list: items, total: items.length };
}

export async function getHomePage(): Promise<{
  banners: VodItem[];
  categories: { type_id: number; type_name: string; list: VodItem[] }[];
}> {
  const catIds = [1, 2, 5, 24, 4, 3];
  const results = await Promise.all(
    catIds.map(async (id) => {
      const res = await getCategoryList(id, 1);
      return {
        type_id: id,
        type_name: CATEGORY_MAP[id] || "未知",
        list: res.list.slice(0, 12),
      };
    })
  );

  const banners = results[0]?.list.slice(0, 5) || [];
  return { banners, categories: results };
}
