export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Redirigir al favicon en la carpeta public
  const baseUrl = request.nextUrl.origin;
  return NextResponse.redirect(`${baseUrl}/favicon.ico`);
}
