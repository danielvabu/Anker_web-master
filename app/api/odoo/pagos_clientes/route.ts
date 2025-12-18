export const runtime = "edge";

import { NextResponse } from "next/server";

export async function GET() {
  const url =
    "https://ankerlogistica.odoo.com/web/dataset/call_kw/account.voucher/web_search_read";

  const payload = {
    id: 5,
    jsonrpc: "2.0",
    method: "call",
    params: {
      model: "account.voucher",
      method: "web_search_read",
      args: [],
      kwargs: {
        specification: {
          date: {},
          name: {},
          voucher_type: {},
          journal_id: { fields: { display_name: {} } },
          partner_id: { fields: { display_name: {} } },
          company_id: { fields: {} },
          amount: {},
          amount_voucher: {},
          state: {},
          currency_id: { fields: { display_name: {} } }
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
            action: 1069,
            model: "account.voucher",
            view_type: "list",
            cids: 1,
            menu_id: 689
          },
          default_voucher_type: "voucher",
          default_partner_type: "customer",
          current_company_id: 1
        },
        count_limit: 10001,
        domain: ["&", ["partner_type", "=", "customer"], ["partner_type", "=", "customer"]]
      }
    }
  };

  const headers = {
    "accept": "*/*",
    "accept-language": "en-US,en;q=0.9",
    "content-type": "application/json",
    "origin": "https://ankerlogistica.odoo.com",
    "priority": "u=1, i",
    "referer": "https://ankerlogistica.odoo.com/web",
    "sec-ch-ua": `"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"`,
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": `"Windows"`,
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
    "x-kl-saas-ajax-request": "Ajax_Request",
    "Cookie": "frontend_lang=es_CO; session_id=17eaa15ffec94a1de05faf54efebdb2a9430c069; cids=1; configured_color_scheme=light; color_scheme=light"
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("API pagos_clientes response:", JSON.stringify(data, null, 2));
    return NextResponse.json(data);
  } catch (error: unknown) {
    const errorMsg =
      error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}