// app/api/destination/countries/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const runtime = 'edge';

type CountryRow = {
  client_country: string;
};

type RpcCountryRow = {
  client_country: string;
};

export async function GET() {
  try {
    const supabase = await createClient();

    // Intentar usar la función RPC primero para mejor rendimiento
    let countries: string[] = [];
    let method = 'unknown';
    
    try {
      // ESTRATEGIA 1: Intentar usar función RPC optimizada
      const { data: rpcData, error: rpcError } = await supabase
        .rpc('get_unique_client_countries');
      
      if (!rpcError && rpcData) {
        countries = (rpcData as RpcCountryRow[]).map((row) => row.client_country?.trim()).filter(Boolean);
        method = 'rpc';
        console.log(`[DEBUG] Usando RPC: Se encontraron ${countries.length} países únicos`);
      } else {
        console.log('[DEBUG] RPC error:', rpcError?.message);
        throw new Error('RPC no disponible');
      }
    } catch {
      console.log('[DEBUG] RPC no disponible, probando estrategia de paginación manual');
      
      try {
        // ESTRATEGIA 2: Usar múltiples consultas para obtener TODOS los registros
        const allData: CountryRow[] = [];
        let from = 0;
        const batchSize = 1000;
        let hasMore = true;

        while (hasMore) {
          const { data, error } = await supabase
            .from("destination_charges")
            .select("client_country")
            .not("client_country", "is", null)
            .not("client_country", "eq", "")
            .range(from, from + batchSize - 1);

          if (error) {
            throw error;
          }

          if (data && data.length > 0) {
            allData.push(...data);
            from += batchSize;
            
            // Si obtuvimos menos registros que el tamaño del lote, no hay más
            if (data.length < batchSize) {
              hasMore = false;
            }
            
            console.log(`[DEBUG] Lote ${Math.floor(from/batchSize)}: ${data.length} registros obtenidos, total acumulado: ${allData.length}`);
          } else {
            hasMore = false;
          }

          // Seguridad: evitar bucles infinitos
          if (from > 100000) {
            console.warn('[DEBUG] Límite de seguridad alcanzado, deteniendo la consulta');
            hasMore = false;
          }
        }

        // Extraemos países únicos y los filtramos
        countries = Array.from(
          new Set(allData.map((r) => (r.client_country || "").trim()))
        ).filter(Boolean);
        
        method = 'paginated';
        console.log(`[DEBUG] Usando consulta paginada: Se encontraron ${countries.length} países únicos de ${allData.length} registros totales`);
        
      } catch {
        console.log('[DEBUG] Paginación falló, usando estrategia simple');
        
        // ESTRATEGIA 3: Consulta simple como último recurso
        const { data, error } = await supabase
          .from("destination_charges")
          .select("client_country")
          .not("client_country", "is", null)
          .not("client_country", "eq", "");

        if (error) {
          throw error;
        }

        // Extraemos países únicos y los filtramos
        countries = Array.from(
          new Set((data ?? []).map((r: CountryRow) => (r.client_country || "").trim()))
        ).filter(Boolean);
        
        method = 'simple';
        console.log(`[DEBUG] Usando consulta simple: Se encontraron ${countries.length} países únicos de ${data?.length || 0} registros`);
      }
    }

    countries.sort(); // Ordenar alfabéticamente

    // Log detallado para debugging
    console.log(`[DEBUG] Países encontrados (${method}):`, countries);

    // Verificar si Guatemala está en la lista
    const hasGuatemala = countries.some(country => 
      country.toLowerCase().includes('guatemala')
    );
    console.log(`[DEBUG] ¿Guatemala está en la lista? ${hasGuatemala}`);

    return NextResponse.json({ 
      success: true, 
      data: countries,
      meta: {
        uniqueCountries: countries.length,
        method: method,
        hasGuatemala: hasGuatemala,
        debug: {
          searchedForGuatemala: true,
          allCountries: countries
        }
      }
    });
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Error desconocido";
    console.error('[ERROR] Error en endpoint de países:', errorMessage);
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
