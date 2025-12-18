import {getClientData} from "@/app/actions/clientes";

export const runtime = "edge";

import { signInAction } from "@/app/actions/auth";
import {NextRequest, NextResponse} from "next/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  // Ejecuta la acción de inicio de sesión en el servidor.
  return await signInAction(formData);
}

export async function GET() {
  return NextResponse.json(await getClientData());
}
