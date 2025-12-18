export const runtime = 'edge';

import { NextResponse } from "next/server";
import {getRoles} from "@/app/actions/roles";


export async function GET(){
    try {
        const result = await getRoles();
        return NextResponse.json({ success: true, data: result.data }, { status: 200 });
    } catch (e) {
        console.error("Error in GET roles :", e);
        return NextResponse.json(
            { success: false, error: "Server error fetching roles" },
            { status: 500 }
        );
    }
}
