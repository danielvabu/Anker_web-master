export const runtime = 'edge';

import {NextResponse} from "next/server";
import {getCotizaciones, submitCotizacion, updateCotizacionStatus} from "@/app/actions/cotizacion";

export async function POST(request: Request){
    try {
        const formData = await request.json();

        // Añadir timestamp u otro procesamiento si es necesario
        const dataToSave = {
        ...formData
        };

        const result = await submitCotizacion(dataToSave);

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

export async function GET() {
    try {
        const leads = await getCotizaciones();
        return NextResponse.json({ success: true, data: leads.data });
    } catch (error) {
        console.error("Error fetching leads:", error);
        return NextResponse.json(
            { success: false, error: "Server error fetching leads" },
            { status: 500 }
        );
    }
}

export async function PUT(request: Request){
    try {
        // Get the ID from the URL as a search parameter
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { success: false, error: "ID parameter is missing" },
                { status: 400 }
            );
        }

        const formData = await request.json();

        // Añadir timestamp u otro procesamiento si es necesario
        const dataToSave = {
            ...formData
        };

        const result = await updateCotizacionStatus(id, dataToSave);

        if (!result.success) {
            console.error("Error updating lead status:", result.error);
            return NextResponse.json(
                { success: false, error: result.error },
                { status: 400 }
            );
        }

        return NextResponse.json({ success: true, data: result.data });
    } catch (error) {
        console.error("Error in leads API route:", error);
        return NextResponse.json(
            { success: false, error: "Server error processing form" },
            { status: 500 }
        );
    }
}
