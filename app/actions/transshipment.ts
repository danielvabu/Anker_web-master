"use server"

import { createClient } from "@/utils/supabase/server";

// Definición del tipo basado en la estructura del Excel
export interface TransshipmentRate {
  id?: string; // Opcional para nuevos registros
  country: string;
  pod: string; // Port of Destination
  frequency: "DAILY" | "WEEKLY" | "FORTNIGHTLY" | "MONTHLY" | "STANDBY";
  route: string;
  transitTime: string; // T.T. column
  mode: "LTL" | "LCL";
  rate_0_10: number; // 0-10 w/m column
  rate_plus_10: number; // +10w/m column
  minimum: number; // MINIMUM column
  collect: "YES" | "NO"; // COLLECT column
  remarks: string; // REMARKS column
  notes: string; // NOTES column
}

interface ActionResult {
  success: boolean;
  message?: string;
  data?: TransshipmentRate[];
  error?: string;
}

export async function createTransshipmentRates(rates: TransshipmentRate[]): Promise<ActionResult> {
  try {
    if (!Array.isArray(rates) || rates.length === 0) {
      return { 
        success: false, 
        message: "No se proporcionaron tarifas de transshipment.", 
        error: "Datos vacíos." 
      };
    }


    const supabase = await createClient();
    
     // Primero, intentar obtener información de la tabla para verificar que existe
    const { error: tableError } = await supabase
      .from('transshipment_rates')
      .select('*')
      .limit(1);
    
    if (tableError) {
      console.error("[Server Action] Error verificando tabla 'transshipment_rates':");
      console.error("Error completo:", JSON.stringify(tableError, null, 2));
      
      return { 
        success: false, 
        message: "Error de conexión o tabla no encontrada.", 
        error: `Error de tabla: ${tableError.message || 'Tabla transshipment_rates no existe o no tienes permisos'}`
      };
    }
    
      // Preparar datos para inserción (remover id si viene del Excel ya que Supabase lo generará)
    const ratesToInsert = rates.map((rate) => {
      const mappedRate = {
        country: rate.country,
        pod: rate.pod,
        frequency: rate.frequency,
        route: rate.route,
        transit_time: rate.transitTime, // Mapear camelCase a snake_case
        mode: rate.mode,
        rate_0_10: rate.rate_0_10,
        rate_plus_10: rate.rate_plus_10,
        minimum: rate.minimum,
        collect: rate.collect,
        remarks: rate.remarks || "", // Puede estar vacío en el Excel
        notes: rate.notes || "", // Puede estar vacío en el Excel
      };
      

      return mappedRate;
    });


    const { data, error } = await supabase
      .from('transshipment_rates')
      .insert(ratesToInsert)
      .select();

    if (error) {
      console.error("[Server Action] Error detallado de Supabase:");
      console.error("Tipo de error:", typeof error);
      console.error("Propiedades disponibles:", Object.keys(error));
      console.error("Código:", error.code);
      console.error("Mensaje:", error.message);
      console.error("Detalles:", error.details);
      console.error("Hint:", error.hint);
      console.error("Error completo:", JSON.stringify(error, null, 2));
      
      // Manejo mejorado de errores
      let errorMessage = "Error desconocido al guardar en la base de datos.";
      
      if (error.message) {
        errorMessage = error.message;
      } else if (error.code) {
        errorMessage = `Error código: ${error.code}`;
      } else {
        errorMessage = "Error de conexión o permisos en Supabase";
      }
      
      return { 
        success: false, 
        message: "Error al guardar en la base de datos.", 
        error: errorMessage
      };
    }


    return { 
      success: true, 
      message: `Se procesaron ${data?.length || 0} tarifas de transshipment exitosamente.`,
      data: data as TransshipmentRate[]
    };

  } catch (error) {
    console.error("[Server Action] Error de excepción al crear tarifas de transshipment:");
    console.error("Tipo de error:", typeof error);
    console.error("Error completo:", error);
    console.error("Stack trace:", error instanceof Error ? error.stack : 'No stack available');
    
    let errorMessage = "Error interno del servidor";
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }
    
    return { 
      success: false, 
      message: "Error interno del servidor al procesar las tarifas de transshipment.",
      error: errorMessage
    };
  }
}

export async function getTransshipmentRates(): Promise<TransshipmentRate[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('transshipment_rates')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching transshipment rates:", error);
      return [];
    }

    // Mapear de vuelta al formato del frontend si es necesario
    return data.map(item => ({
      ...item,
      transitTime: item.transit_time,
    })) as TransshipmentRate[];
  } catch (error) {
    console.error("Error in getTransshipmentRates:", error);
    return [];
  }
}
