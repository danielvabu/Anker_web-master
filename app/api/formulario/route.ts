import {getFormularioById, getFormularios} from "@/app/actions/visor_formulario";

export const runtime = "edge";

import { NextResponse } from "next/server";
// Update the import to reference the correct module where submitCommercialForm is exported
import { submitCommercialForm } from "@/app/actions/formulario";

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    // Añadir timestamp u otro procesamiento si es necesario
    const dataToSave = {
      ...formData
    };

    const result = await submitCommercialForm(dataToSave);

    if (!result.success) {
      console.error("Error saving form data:", result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error("Error in formulario API route:", error);
    return NextResponse.json(
      { success: false, error: "Server error processing form" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    // Verificar si se está solicitando un formulario específico
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    let result;
    if (id) {
      result = await getFormularioById(id);
    } else {
      result = await getFormularios();
    }

    if (!result.success) {
      console.error("Error fetching form data:", result.error);
      return NextResponse.json(
          { success: false, error: result.error },
          { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error("Error in getFormularios API route:", error);
    return NextResponse.json(
        { success: false, error: "Server error fetching forms" },
        { status: 500 }
    );
  }
}
