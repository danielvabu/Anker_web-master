import type { ActionResult } from "@/app/actions/loadplan";
import {NextResponse} from "next/server";
import {createLoadPlans, getLoadPlans, updateLoadPlan, LoadPlanItem} from "@/app/actions/loadplan";

export const runtime = "edge";

export async function GET() {
    try {
        const plans = await getLoadPlans();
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
        if (!Array.isArray(data)) {
            return NextResponse.json(
                { success: false, error: "Los datos deben ser un array de planes de carga." },
                { status: 400 }
            );
        }
        const toUpdate = data.filter((plan: LoadPlanItem) => !!plan.internalId);
        const toCreate = data.filter((plan: LoadPlanItem) => !plan.internalId);

        // Validar errores en update
        for (const plan of toUpdate) {
            const result = await updateLoadPlan(plan);
            if (!result.success) {
                return NextResponse.json(result, { status: 400 });
            }
        }

        // Validar errores en create
        let createResult: ActionResult = { success: true, data: [], message: '' };
        if (toCreate.length > 0) {
            createResult = await createLoadPlans(toCreate);
            if (!createResult.success) {
                return NextResponse.json(createResult, { status: 400 });
            }
        }


        return NextResponse.json({
            success: true,
            message: "Procesamiento de planes de carga completado.",
            data: []
        });

    } catch (error) {
        console.error("Error fetching leads:", error);
        return NextResponse.json(
            { success: false, error: "Server error fetching leads" },
            { status: 500 }
        );
    }
}
