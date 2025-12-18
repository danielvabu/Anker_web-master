// app/api/destination/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const runtime = 'edge';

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

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const country = searchParams.get("country");
    
    // Si no se especifica país, devolver error pidiendo que se especifique
    if (!country) {
      return NextResponse.json(
        { success: false, error: "Parámetro 'country' es requerido. Use ?country=<nombre_del_pais>" },
        { status: 400 }
      );
    }

    const limit = Number(searchParams.get("limit") ?? "10000"); // Aumentamos el límite por defecto
    const from = Number(searchParams.get("from") ?? "0");

    const supabase = await createClient();

    // Select con count para saber si hay más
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

// Endpoint POST para crear nuevos destination charges
export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Se esperaba un array de destination charges" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Mapear los datos del frontend al formato de la base de datos
    const mappedData = body.map((item: {
      item: string;
      currency: string;
      rate: number | string;
      unit: string;
      min: number | string;
      agentName: string;
      contactName: string;
      contactEmail: string;
      contactPhone: string;
      country: string;
      portName: string;
      clientCountry: string;
      modality: string;
      operation: string;
    }) => ({
      item: item.item,
      currency: item.currency,
      rate: item.rate,
      unit: item.unit,
      min: item.min,
      agent_name: item.agentName,
      contact_name: item.contactName,
      contact_email: item.contactEmail,
      contact_phone: item.contactPhone,
      country: item.country,
      port_name: item.portName,
      client_country: item.clientCountry,
      modality: item.modality,
      operation: item.operation,
    }));

    const { data, error } = await supabase
      .from("destination_charges")
      .insert(mappedData);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message || "Error al insertar destination charges" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `${body.length} destination charges insertados exitosamente`,
      data
    });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

