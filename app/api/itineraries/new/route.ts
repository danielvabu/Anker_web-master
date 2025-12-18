export const runtime = "edge";

import { newItinerary } from "@/app/actions/itineraries";
import { NextRequest, NextResponse } from "next/server";

// Actualiza las columnas para que coincidan EXACTAMENTE con los nombres en la base de datos
const VALID_COLUMNS_MAP: Record<string, string> = {
  'country': 'pol',
  'pol': 'polCity',  
  'pol_city': 'polCity',  // Posibles variaciones del nombre
  'pol_name': 'polCity',  // Posibles variaciones del nombre
  'country_1': 'pod',
  'pod': 'podCity',  
  'pod_city': 'podCity',  // Posibles variaciones del nombre
  'pod_name': 'podCity',  // Posibles variaciones del nombre
  'connection': 'connection',  // Nueva columna
  'conection': 'connection',   // Variación con una sola 'N'
  'closing': 'closing',
  'etd': 'etd',
  'eta': 'eta',
  'carrier': 'carrier',
  'vessel': 'vessel',
  'voyage': 'voyage',
  'id': 'id'
};

export async function POST(request: NextRequest) {
  try {
    const jsonData = await request.json();
    
    // Normalizar y mapear a los nombres correctos de columnas
    const normalizedData = jsonData.map((item: Record<string, unknown>) => {
      const normalized: Record<string, unknown> = {};
      
      // Aplicar el mapeo para los campos que existen
      Object.keys(item).forEach(key => {
        const lowercaseKey = key.toLowerCase();
        if (VALID_COLUMNS_MAP[lowercaseKey]) {
          normalized[VALID_COLUMNS_MAP[lowercaseKey]] = item[key];
        }
      });
      
      // Añadir valores predeterminados para campos obligatorios faltantes
      if (!normalized['polCity']) {
        // Usar el valor de POL como polCity si no existe el campo
        normalized['polCity'] = normalized['pol'] || "Desconocido";
      }
      
      if (!normalized['podCity']) {
        // Usar el valor de POD como podCity si no existe el campo
        normalized['podCity'] = normalized['pod'] || "Desconocido";
      }
      
      return normalized;
    });
    
    // Log para depuración
    console.log("Datos normalizados:", JSON.stringify(normalizedData[0]));
    
    const result = await newItinerary(normalizedData);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error processing itinerary data:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error desconocido" },
      { status: 500 }
    );
  }
}