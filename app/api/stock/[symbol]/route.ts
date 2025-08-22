// app/api/stock/[symbol]/route.ts
import { NextResponse } from "next/server";
// @ts-ignore
import finnhub from "finnhub";

const client = new finnhub.DefaultApi(new finnhub.Configuration({
  apiKey: process.env.FINNHUB_KEY || ""
}));

export async function GET(request: Request, { params }: { params: { symbol: string } }) {
  try {
    const quote = await client.quote(params.symbol);
    return NextResponse.json(quote);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stock" }, { status: 500 });
  }
}
