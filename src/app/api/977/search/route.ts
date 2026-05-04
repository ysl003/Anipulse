import { NextRequest, NextResponse } from "next/server";
import { searchVod } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const keyword = req.nextUrl.searchParams.get("q") || "";
  const page = parseInt(req.nextUrl.searchParams.get("page") || "1");
  if (!keyword)
    return NextResponse.json({ error: "Missing keyword" }, { status: 400 });
  try {
    const data = await searchVod(keyword, page);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
