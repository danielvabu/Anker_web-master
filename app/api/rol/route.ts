export const runtime = 'edge';

import { NextResponse } from "next/server";
import {getPermissions} from "@/app/actions/roles";


export async function GET(){
    try {
        const result = await getPermissions();
        return NextResponse.json({ success: true, data: result }, { status: 200 });
    } catch (e) {
        console.error("Error in GET roles and permissions:", e);
        return NextResponse.json(
            { success: false, error: "Server error fetching roles and permissions" },
            { status: 500 }
        );
    }
}
