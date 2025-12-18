export const runtime = 'edge';

import { NextResponse } from "next/server";

export async function GET() {
    const url = "https://ankerlogistica.odoo.com/web/dataset/call_kw/res.partner/web_search_read";
    
    const payload = {
        id: 5,
        jsonrpc: "2.0",
        method: "call",
        params: {
            model: "res.partner",
            method: "web_search_read",
            args: [],
            kwargs: {
                specification: {
                    currency_id: { fields: {} },
                    name: {},
                    followup_responsible_id: { fields: { display_name: {} } },
                    user_id: { fields: { display_name: {} } },
                    followup_reminder_type: {},
                    followup_status: {},
                    followup_next_action_date: {},
                    followup_line_id: { fields: { display_name: {} } },
                    total_due: {},
                    total_overdue: {},
                    activity_ids: { fields: {} },
                    activity_exception_decoration: {},
                    activity_exception_icon: {},
                    activity_state: {},
                    activity_summary: {},
                    activity_type_icon: {},
                    activity_type_id: { fields: { display_name: {} } }
                },
                offset: 0,
                order: "",
                limit: 80,
                context: {
                    lang: "es_CO",
                    tz: "America/Bogota",
                    uid: 17,
                    allowed_company_ids: [1],
                    bin_size: true,
                    params: {
                        action: 329,
                        model: "res.partner",
                        view_type: "list",
                        cids: 1,
                        menu_id: 206
                    },
                    res_partner_search_mode: "customer",
                    current_company_id: 1
                },
                count_limit: 10001,
                domain: [
                    "&",
                    "&",
                    "|",
                    ["parent_id", "=", false],
                    ["is_company", "=", true],
                    ["customer_rank", ">", 0],
                    ["followup_status", "in", ["in_need_of_action", "with_overdue_invoices"]]
                ]
            }
        }
    };

    const headers = {
        "accept": "*/*",
        "accept-language": "en-US,en;q=0.9,es;q=0.8,de;q=0.7",
        "content-type": "application/json",
        "origin": "https://ankerlogistica.odoo.com",
        "priority": "u=1, i",
        "referer": "https://ankerlogistica.odoo.com/web",
        "sec-ch-ua": `"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"`,
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": `"Windows"`,
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-origin",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
        "x-kl-saas-ajax-request": "Ajax_Request",
        "Cookie": "tz=America/Bogota; frontend_lang=es_CO; session_id=17eaa15ffec94a1de05faf54efebdb2a9430c069; cids=1"
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log("API response:", JSON.stringify(data, null, 2));
        return NextResponse.json(data);
    } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : "Error desconocido";
        return NextResponse.json({ error: errorMsg }, { status: 500 });
    }
}