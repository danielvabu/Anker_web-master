// app/actions/destination.ts
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

type DbRow = {
  item: string;
  currency: string;
  rate: number | string;
  unit: string;
  min: number | string;
  agent_name: string;
  contact_name: string | null;
  contact_email: string;
  contact_phone: string;
  country: string | null;
  port_name: string;
  client_country: string;
  modality: string | null;
  operation: string | null;
};

export type ApiItem = {
  item: string;
  currency: string;
  rate: number | string;
  unit: string;
  min: number | string;
  agentName: string;
  contactName: string | null;
  contactEmail: string;
  contactPhone: string;
  country: string | null;
  portName: string;
  clientCountry: string;
  modality: string | null;
  operation: string | null;
};

// Función para obtener solo los países disponibles
export async function getAvailableCountries() {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("destination_charges")
      .select("client_country")
      .not("client_country", "is", null);

    if (error) {
      throw new Error(error.message || "Error al obtener países");
    }

    // Extraemos países únicos y los filtramos
    const countries = Array.from(
      new Set((data ?? []).map((r: { client_country: string }) => (r.client_country || "").trim()))
    ).filter(Boolean).sort();

    return { success: true, data: countries };
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    return { success: false, error: errorMessage };
  }
}

// Función para obtener datos de un país específico
export async function getDestinationsByCountry(country: string) {
  try {
    if (!country) {
      throw new Error("País es requerido");
    }

    const supabase = await createClient();

    const { data, error, count } = await supabase
      .from("destination_charges")
      .select("*", { count: "exact" })
      .eq("client_country", country)
      .order("port_name", { ascending: true })
      .order("modality", { ascending: true, nullsFirst: false })
      .order("operation", { ascending: true, nullsFirst: false });

    if (error) {
      throw new Error(error.message || "Error al obtener cargos");
    }

    const mapped: ApiItem[] = (data ?? []).map((row: DbRow) => ({
      item: row.item,
      currency: row.currency,
      rate: row.rate,
      unit: row.unit,
      min: row.min,
      agentName: row.agent_name,
      contactName: row.contact_name,
      contactEmail: row.contact_email,
      contactPhone: row.contact_phone,
      country: row.country,
      portName: row.port_name,
      clientCountry: row.client_country,
      modality: row.modality,
      operation: row.operation,
    }));

    return {
      success: true,
      data: mapped,
      total: count ?? null,
    };
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    return { success: false, error: errorMessage };
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const country = searchParams.get("country"); // client_country seleccionado
    const limit = Number(searchParams.get("limit") ?? "2000");
    const from = Number(searchParams.get("from") ?? "0");

    if (!country) {
      return NextResponse.json(
        { success: false, error: "Falta parámetro ?country=<client_country>" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Select con count para saber si hay más (útil si luego quieres 'Load more')
    const { data, error, count } = await supabase
      .from("destination_charges")
      .select("*", { count: "exact" })
      .eq("client_country", country)
      .order("port_name", { ascending: true })
      .order("modality", { ascending: true, nullsFirst: false })
      .order("operation", { ascending: true, nullsFirst: false })
      .range(from, from + limit - 1);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message || "Error al obtener cargos" },
        { status: 500 }
      );
    }

    const mapped: ApiItem[] = (data ?? []).map((row: DbRow) => ({
      item: row.item,
      currency: row.currency,
      rate: row.rate,
      unit: row.unit,
      min: row.min,
      agentName: row.agent_name,
      contactName: row.contact_name,
      contactEmail: row.contact_email,
      contactPhone: row.contact_phone,
      country: row.country,
      portName: row.port_name,
      clientCountry: row.client_country,
      modality: row.modality,
      operation: row.operation,
    }));

    const nextFrom = from + mapped.length;
    const hasMore = typeof count === "number" ? nextFrom < count : false;

    return NextResponse.json({
      success: true,
      data: mapped,
      paging: { from, limit, nextFrom, total: count ?? null, hasMore },
    });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
