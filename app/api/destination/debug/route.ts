// app/api/destination/debug/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const runtime = 'edge';

export async function GET() {
  try {
    const supabase = await createClient();

    // Consulta 1: Ver todos los países que contienen "guatemala" (case insensitive)
    const { data: guatemalaData, error: guatemalaError } = await supabase
      .from("destination_charges")
      .select("client_country")
      .ilike("client_country", "%guatemala%");

    // Consulta 2: Ver una muestra de todos los países únicos
    const { data: sampleData, error: sampleError } = await supabase
      .from("destination_charges")
      .select("client_country")
      .not("client_country", "is", null)
      .not("client_country", "eq", "")
      .limit(50);

    // Consulta 3: Contar total de registros
    const { count: totalCount } = await supabase
      .from("destination_charges")
      .select("*", { count: "exact", head: true });

    // Consulta 4: Ver países únicos con conteo (limitado)
    const { data: countryCountData, error: countryCountError } = await supabase
      .from("destination_charges")
      .select("client_country")
      .not("client_country", "is", null)
      .not("client_country", "eq", "")
      .range(0, 5000);

    const uniqueCountries = countryCountData 
      ? Array.from(new Set(countryCountData.map(r => r.client_country?.trim()))).filter(Boolean)
      : [];

    const debugInfo = {
      totalRecordsInTable: totalCount,
      guatemalaSearchResults: {
        found: guatemalaData?.length || 0,
        data: guatemalaData?.map(r => r.client_country) || [],
        error: guatemalaError?.message || null
      },
      sampleCountries: {
        data: sampleData?.map(r => r.client_country).slice(0, 20) || [],
        error: sampleError?.message || null
      },
      uniqueCountriesFromSample: {
        count: uniqueCountries.length,
        countries: uniqueCountries.sort(),
        hasGuatemala: uniqueCountries.some(c => c?.toLowerCase().includes('guatemala')),
        rawSampleSize: countryCountData?.length || 0,
        error: countryCountError?.message || null
      },
      timestamp: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      debug: debugInfo
    });

  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    return NextResponse.json(
      { 
        success: false, 
        error: errorMessage,
        debug: {
          timestamp: new Date().toISOString(),
          errorDetails: e instanceof Error ? e.stack : 'Unknown error'
        }
      },
      { status: 500 }
    );
  }
}
