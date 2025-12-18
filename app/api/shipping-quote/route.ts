import { NextResponse } from "next/server";
import { sendShippingQuoteEmail } from "@/app/actions/shipping-quote";

export const runtime = 'edge';

export async function POST(request: Request) {
  const body = await request.json();
  const result = await sendShippingQuoteEmail(body);
  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 500 });
  }
  return NextResponse.json({ success: true, id: result.id });
}