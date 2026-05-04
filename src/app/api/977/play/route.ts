import { NextRequest, NextResponse } from "next/server";
import { getPlayInfo } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const hash = req.nextUrl.searchParams.get("hash") || "";
  const sid = parseInt(req.nextUrl.searchParams.get("sid") || "1");
  const nid = parseInt(req.nextUrl.searchParams.get("nid") || "1");
  if (!hash)
    return NextResponse.json({ error: "Missing hash" }, { status: 400 });
  try {
    const data = await getPlayInfo(hash, sid, nid);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
