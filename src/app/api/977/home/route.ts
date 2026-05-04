import { NextResponse } from "next/server";
import { getHomePage } from "@/lib/crawler";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getHomePage();
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
