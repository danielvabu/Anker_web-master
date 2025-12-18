import {NextResponse} from "next/server";
import {createTransshipmentRates, getTransshipmentRates} from "@/app/actions/transshipment";

export const runtime = "edge";

export async function GET() {
    try {
        const plans = await getTransshipmentRates();
        return NextResponse.json(plans);
    } catch (error) {
        console.error("Error fetching leads:", error);
        return NextResponse.json(
            { success: false, error: "Server error fetching leads" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const shipmentRates = await createTransshipmentRates(data);
        return NextResponse.json(shipmentRates);
    } catch (error) {
        console.error("Error fetching leads:", error);
        return NextResponse.json(
            { success: false, error: "Server error fetching leads" },
            { status: 500 }
        );
    }
}
