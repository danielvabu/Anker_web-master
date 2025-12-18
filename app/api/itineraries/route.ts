export const runtime = "edge";

import { NextResponse } from "next/server";
import { getItineraries } from "@/app/actions/itineraries";

export async function GET() {
  const itineraries = await getItineraries();
  return NextResponse.json(itineraries);
}