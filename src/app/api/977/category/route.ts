import { NextRequest, NextResponse } from "next/server";
import { getCategoryList } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const typeId = parseInt(req.nextUrl.searchParams.get("type") || "1");
  const page = parseInt(req.nextUrl.searchParams.get("page") || "1");
  try {
    const data = await getCategoryList(typeId, page);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
