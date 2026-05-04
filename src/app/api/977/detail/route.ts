import { NextRequest, NextResponse } from "next/server";
import { getVodDetail } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const hash = req.nextUrl.searchParams.get("hash") || "";
  if (!hash)
    return NextResponse.json({ error: "Missing hash" }, { status: 400 });
  try {
    const data = await getVodDetail(hash);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
