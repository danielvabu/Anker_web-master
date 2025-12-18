export const runtime = "edge";

import { NextResponse } from "next/server";

export async function GET() {
  const url =
    "https://ankerlogistica.odoo.com/web/dataset/call_kw/account.report/get_report_information";

  const payload = {
    id: 5,
    jsonrpc: "2.0",
    method: "call",
    params: {
      model: "account.report",
      method: "get_report_information",
      args: [
        7,
        {
          companies: [
            { name: "ANKER LOGISTICA Y CARGA SAS", id: 1, currency_id: 8 }
          ],
          variants_source_id: 7,
          has_inactive_variants: false,
          available_variants: [
            { id: 7, name: "Estado de resultados", country_id: false }
          ],
          selected_variant_id: 7,
          sections_source_id: 7,
          sections: [],
          has_inactive_sections: false,
          report_id: 7,
          allow_domestic: true,
          fiscal_position: "all",
          available_vat_fiscal_positions: [],
          date: {
            string: "2025",
            period_type: "fiscalyear",
            mode: "range",
            date_from: "2025-01-01",
            date_to: "2025-12-31",
            filter: "this_year"
          },
          available_horizontal_groups: [],
          selected_horizontal_group_id: null,
          comparison: {
            filter: "no_comparison",
            number_period: 1,
            date_from: "2025-01-01",
            date_to: "2025-12-31",
            periods: []
          },
          all_entries: false,
          aml_ir_filters: [],
          buttons: [
            {
              name: "PDF",
              sequence: 10,
              action: "export_file",
              action_param: "export_to_pdf",
              file_export_type: "PDF",
              branch_allowed: true,
              always_show: true
            },
            {
              name: "XLSX",
              sequence: 20,
              action: "export_file",
              action_param: "export_to_xlsx",
              file_export_type: "XLSX",
              branch_allowed: true,
              always_show: true
            },
            {
              name: "Guardar",
              sequence: 100,
              action: "open_report_export_wizard"
            }
          ],
          export_mode: null,
          hide_0_lines: false,
          journals: [
            { id: 32, model: "account.journal", name: "AJUSTES CONTABLES", title: "AJUSTES CONTABLES - AJC", selected: false, type: "general" },
            { id: 11, model: "account.journal", name: "BANCO BBVA", title: "BANCO BBVA - BNK5", selected: false, type: "bank" },
            { id: 8, model: "account.journal", name: "BANCO DE BOGOTA", title: "BANCO DE BOGOTA - BNK2", selected: false, type: "bank" },
            { id: 9, model: "account.journal", name: "BANCO ITAU COLOMBIA", title: "BANCO ITAU COLOMBIA - BNK3", selected: false, type: "bank" },
            { id: 39, model: "account.journal", name: "CLIENTES EXTERIOR", title: "CLIENTES EXTERIOR - CEXT", selected: false, type: "general" },
            { id: 54, model: "account.journal", name: "CRUCE DE CUENTAS", title: "CRUCE DE CUENTAS - CRC", selected: false, type: "general" },
            { id: 7, model: "account.journal", name: "CUENTA BANCOLOMBIA", title: "CUENTA BANCOLOMBIA - BNK1", selected: false, type: "bank" },
            { id: 14, model: "account.journal", name: "DOCUMENTO SOPORTE", title: "DOCUMENTO SOPORTE - DES", selected: false, type: "purchase" },
            { id: 28, model: "account.journal", name: "DOCUMENTO SOPORTE NR", title: "DOCUMENTO SOPORTE NR - DES1", selected: false, type: "purchase" },
            { id: 4, model: "account.journal", name: "Diferencia de cambio", title: "Diferencia de cambio - CAMBI", selected: false, type: "general" },
            { id: 10, model: "account.journal", name: "EGRESO BANCO ITAU PANAMA", title: "EGRESO BANCO ITAU PANAMA - EGITP", selected: false, type: "bank" },
            { id: 20, model: "account.journal", name: "EGRESOS BANCO DE BBVA 0127", title: "EGRESOS BANCO DE BBVA 0127 - EGBBV", selected: false, type: "bank" },
            { id: 18, model: "account.journal", name: "EGRESOS BANCO DE BOGOTA 3580", title: "EGRESOS BANCO DE BOGOTA 3580 - EGBDB", selected: false, type: "bank" },
            { id: 19, model: "account.journal", name: "EGRESOS BANCO DE ITAU 5978", title: "EGRESOS BANCO DE ITAU 5978 - EGIT", selected: false, type: "bank" },
            { id: 27, model: "account.journal", name: "EGRESOS BANCOLOMBIA 4419", title: "EGRESOS BANCOLOMBIA 4419 - EGB1", selected: false, type: "bank" },
            { id: 16, model: "account.journal", name: "EGRESOS BANCOLOMBIA 4419", title: "EGRESOS BANCOLOMBIA 4419 - EGB", selected: false, type: "bank" },
            { id: 31, model: "account.journal", name: "EGRESOS VARIOS", title: "EGRESOS VARIOS - VAR", selected: false, type: "general" },
            { id: 6, model: "account.journal", name: "Efectivo", title: "Efectivo - CSH1", selected: false, type: "cash" },
            { id: 1, model: "account.journal", name: "FACTURA ELECTRONICA DE VENTA", title: "FACTURA ELECTRONICA DE VENTA - INV", selected: false, type: "sale" },
            { id: 2, model: "account.journal", name: "Facturas de proveedores", title: "Facturas de proveedores - FACTU", selected: false, type: "purchase" },
            { id: 30, model: "account.journal", name: "GASTOS CAJA MENOR", title: "GASTOS CAJA MENOR - GCM", selected: false, type: "purchase" },
            { id: 5, model: "account.journal", name: "Impuestos de base de efectivo", title: "Impuestos de base de efectivo - CABA", selected: false, type: "general" },
            { id: 29, model: "account.journal", name: "NOTA BANCARIA", title: "NOTA BANCARIA - NB", selected: false, type: "general" },
            { id: 40, model: "account.journal", name: "NOTAS CREDITO MAGAYA (PES)", title: "NOTAS CREDITO MAGAYA - NCM", selected: false, type: "general" },
            { id: 43, model: "account.journal", name: "Nomina", title: "Nomina - NMN", selected: false, type: "general" },
            { id: 45, model: "account.journal", name: "Nomina Electronica", title: "Nomina Electronica - NE", selected: false, type: "general" },
            { id: 13, model: "account.journal", name: "Nota Credito Compra", title: "Nota Credito Compra - NC", selected: false, type: "purchase" },
            { id: 33, model: "account.journal", name: "Nota debito", title: "Nota debito - NDK", selected: false, type: "sale" },
            { id: 3, model: "account.journal", name: "Operaciones varias", title: "Operaciones varias - Vario", selected: false, type: "general" },
            { id: 38, model: "account.journal", name: "PROVEEDOR EXTERIOR", title: "PROVEEDOR EXTERIOR - PEXT", selected: false, type: "general" },
            { id: 24, model: "account.journal", name: "RECIBO DE CAJA BANCO BBVA 0127", title: "RECIBO DE CAJA BANCO BBVA 0127 - RCBD1", selected: false, type: "bank" },
            { id: 23, model: "account.journal", name: "RECIBO DE CAJA BANCO DE BOGOTA 3580", title: "RECIBO DE CAJA BANCO DE BOGOTA 3580 - RCBDB", selected: false, type: "bank" },
            { id: 22, model: "account.journal", name: "RECIBO DE CAJA BANCO DE ITAU 5978", title: "RECIBO DE CAJA BANCO DE ITAU 5978 - RCIT", selected: false, type: "bank" },
            { id: 26, model: "account.journal", name: "RECIBO DE CAJA BANCO ITAU PANAMA", title: "RECIBO DE CAJA BANCO ITAU PANAMA - RCITP", selected: false, type: "bank" },
            { id: 25, model: "account.journal", name: "RECIBO DE CAJA BANCOLOMBIA 4419", title: "RECIBO DE CAJA BANCOLOMBIA 4419 - RCB", selected: false, type: "bank" },
            { id: 34, model: "account.journal", name: "RECIBOS DE CAJA VARIOS (PES)", title: "RECIBOS DE CAJA VARIOS - RCV", selected: false, type: "general" },
            { id: 17, model: "account.journal", name: "Recibos de Caja (PES)", title: "Recibos de Caja - RC", selected: false, type: "general" },
            { id: 42, model: "account.journal", name: "Salarios", title: "Salarios - SLR", selected: false, type: "general" },
            { id: 35, model: "account.journal", name: "VARIOS MAGAYA", title: "VARIOS MAGAYA - ANKL", selected: false, type: "general" },
            { id: 51, model: "account.journal", name: "Valuación de inventario", title: "Valuación de inventario - STJ", selected: false, type: "general" },
            { id: 41, model: "account.journal", name: "Ventas (Afectación contable)", title: "Ventas (Afectación contable) - VSC", selected: false, type: "sale" }
          ],
          name_journal_group: "Todos los diarios",
          multi_currency: false,
          unreconciled: false,
          rounding_unit: "decimals",
          rounding_unit_names: {
            decimals: ".$",
            units: "$",
            thousands: "K$",
            millions: "M$"
          },
          unfold_all: false,
          unfolded_lines: [],
          column_headers: [
            [
              {
                name: "2025",
                forced_options: {
                  date: {
                    string: "2025",
                    period_type: "fiscalyear",
                    mode: "range",
                    date_from: "2025-01-01",
                    date_to: "2025-12-31",
                    filter: "this_year"
                  }
                }
              }
            ]
          ],
          display_analytic_groupby: true,
          display_analytic_plan_groupby: true,
          include_analytic_without_aml: false,
          analytic_accounts_groupby: [],
          selected_analytic_account_groupby_names: [],
          analytic_plans_groupby: [],
          selected_analytic_plan_groupby_names: [],
          columns: [
            {
              name: "Balance",
              column_group_key:
                "(('forced_options', (('date', (('date_from', '2025-01-01'), ('date_to', '2025-12-31'), ('filter', 'this_year'), ('mode', 'range'), ('period_type', 'fiscalyear'), ('string', '2025'))),)), ('horizontal_groupby_element', ()))",
              expression_label: "balance",
              sortable: false,
              figure_type: "monetary",
              blank_if_zero: true,
              style: "text-align: center; white-space: nowrap;"
            }
          ],
          column_groups: {
            "(('forced_options', (('date', (('date_from', '2025-01-01'), ('date_to', '2025-12-31'), ('filter', 'this_year'), ('mode', 'range'), ('period_type', 'fiscalyear'), ('string', '2025'))),)), ('horizontal_groupby_element', ()))": {
              forced_options: {
                date: {
                  string: "2025",
                  period_type: "fiscalyear",
                  mode: "range",
                  date_from: "2025-01-01",
                  date_to: "2025-12-31",
                  filter: "this_year"
                }
              },
              forced_domain: []
            }
          },
          show_debug_column: false,
          show_growth_comparison: false,
          order_column: null,
          display_hierarchy_filter: true,
          hierarchy: false,
          prefix_groups_threshold: 0
        }
      ],
      kwargs: {
        context: {
          lang: "es_CO",
          tz: "America/Bogota",
          uid: 17,
          allowed_company_ids: [1],
          params: {
            action: 302,
            cids: 1,
            menu_id: 192
          },
          report_id: 7
        }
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
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
    "x-kl-saas-ajax-request": "Ajax_Request",
    "Cookie":
      "frontend_lang=es_CO; session_id=17eaa15ffec94a1de05faf54efebdb2a9430c069; cids=1; configured_color_scheme=light; color_scheme=light"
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
    console.log("API estado_resultados response:", JSON.stringify(data, null, 2));
    return NextResponse.json(data);
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}