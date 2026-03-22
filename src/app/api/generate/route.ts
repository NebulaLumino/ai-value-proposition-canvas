import { NextRequest, NextResponse } from "next/server";
import { generateVPC } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { customerSegment, jobs, pains, gains, productGains, painRelievers, gainCreators } = await req.json();
    if (!customerSegment) return NextResponse.json({ error: "Customer segment is required." }, { status: 400 });
    const result = await generateVPC({ customerSegment, jobs: jobs || "Not specified", pains: pains || "Not specified", gains: gains || "Not specified", productGains: productGains || "Not specified", painRelievers: painRelievers || "Not specified", gainCreators: gainCreators || "Not specified" });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
