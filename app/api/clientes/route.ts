import {getClientName} from "@/app/actions/clientes";

export const runtime = 'edge';

import { NextResponse } from "next/server";

export async function GET() {
    // Updated URL from curl command
    const url = "https://ankerlogistica.odoo.com/web/dataset/call_kw/account.move/web_search_read";
    const { client } = await getClientName();
    // Updated payload from curl command
    const payload = {
        id: 8, // Updated ID
        jsonrpc: "2.0",
        method: "call",
        params: {
            model: "account.move", // Updated model
            method: "web_search_read",
            args: [],
            kwargs: {
                specification: { // Updated specification fields
                    made_sequence_hole: {},
                    name: {},
                    code_cw: {},
                    fe_invoice_name: {},
                    invoice_partner_display_name: {},
                    invoice_date: {},
                    date: {},
                    ie_event_display: {},
                    fe_state_msg: {},
                    invoice_date_due: {},
                    doc_validity: {},
                    closure: {},
                    service_level: {},
                    shipmentid: {},
                    department_code: {},
                    eta: {},
                    etd: {},
                    eta_txt: {},
                    etd_txt: {},
                    invoice_origin: {},
                    payment_reference: {},
                    ref: {},
                    invoice_user_id: { fields: { display_name: {} } },
                    team_id: { fields: { display_name: {} } },
                    activity_ids: { fields: {} },
                    activity_exception_decoration: {},
                    activity_exception_icon: {},
                    activity_state: {},
                    activity_summary: {},
                    activity_type_icon: {},
                    activity_type_id: { fields: { display_name: {} } },
                    company_id: { fields: {} },
                    amount_untaxed_signed: {},
                    amount_tax_signed: {},
                    amount_total_signed: {},
                    amount_total_in_currency_signed: {},
                    amount_residual_signed: {},
                    payment_mode_id: { fields: { display_name: {} } },
                    amount_residual: {},
                    currency_id: { fields: { display_name: {} } },
                    company_currency_id: { fields: {} },
                    to_check: {},
                    payment_state: {},
                    edi_state: {},
                    edi_blocking_level: {},
                    edi_error_message: {},
                    state: {},
                    narration: {},
                    move_type: {}
                },
                offset: 0,
                order: "",
                limit: 80,
                context: { // Updated context
                    lang: "es_CO",
                    tz: "America/Bogota",
                    uid: 17,
                    allowed_company_ids: [1],
                    bin_size: true,
                    params: {
                        action: 232, // Updated action
                        model: "account.move", // Updated model in params
                        view_type: "list",
                        cids: 1,
                        menu_id: 118 // Updated menu_id
                    },
                    default_move_type: "out_invoice", // Added default_move_type
                    default_type_note: false, // Added default_type_note
                    current_company_id: 1
                },
                count_limit: 10001,
                domain: [ // Updated domain
                    "&",
                    "&",
                    ["move_type", "=", "out_invoice"],
                    ["type_note", "=", false],
                    "|",
                    "|",
                    "|",
                    "|",
                    ["name", "ilike", `${client}`],
                    ["invoice_origin", "ilike", `${client}`],
                    ["ref", "ilike", `${client}`],
                    ["payment_reference", "ilike", `${client}`],
                    ["partner_id", "child_of", `${client}`]
                ]
            }
        }
    };

    // Updated headers from curl command
    const headers = {
        "accept": "*/*",
        "accept-language": "en-US,en;q=0.9", // Updated accept-language
        "content-type": "application/json",
        "origin": "https://ankerlogistica.odoo.com",
        "priority": "u=1, i",
        "referer": "https://ankerlogistica.odoo.com/web",
        "sec-ch-ua": `"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"`, // Updated sec-ch-ua
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": `"Windows"`,
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-origin",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36", // Updated user-agent
        "x-kl-saas-ajax-request": "Ajax_Request",
        "Cookie": "tz=America/Bogota; frontend_lang=es_CO; session_id=17eaa15ffec94a1de05faf54efebdb2a9430c069; cids=1" // Updated Cookie with new session_id
    };

    try {
        if (!client || client.length < 5) {
            return NextResponse.json({ error: 'No hay cliente asignado para la consulta' }, { status: 500 });
        }
        const response = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            // Provide more context on error
            const errorBody = await response.text();
            console.error("API Error Response:", errorBody);
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        // Optional: Log the successful response data
        // console.log("API response:", JSON.stringify(data, null, 2));
        return NextResponse.json(data);
    } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : "Error desconocido";
        console.error("Fetch Error:", errorMsg); // Log the error server-side
        return NextResponse.json({ error: errorMsg }, { status: 500 });
    }
}
