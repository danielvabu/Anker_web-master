"use server"

import { createClient } from "@/utils/supabase/server";
import { PostgrestError } from '@supabase/supabase-js';

// Definición del tipo (coincide con tu dashboard)
export interface LoadPlanItem {
  id?: string; // Opcional para nuevos registros
  status: "In Transit" | "Received" | "Loaded" | "Delivered" | "Awaiting Instructions" | "Unknown" | "Not Specified";
  type: "Maritime" | "Land" | "Air" | "Not Specified";
  reference: string;
  description: string;
  destination: string;
  originPort: string;
  pieces: number;
  weight: number;
  volume: number;
  departureDate: string;
  arrivalDate: string;
  container: string;
  internalId?: string; // ID interno para actualizaciones, opcional para nuevos registros
}

export interface ActionResult {
  success: boolean;
  message?: string;
  data?: LoadPlanItem[];
  error?: string;
}

export async function createLoadPlans(plans: LoadPlanItem[]): Promise<ActionResult> {
  try {
    if (!Array.isArray(plans) || plans.length === 0) {
      return { 
        success: false, 
        message: "No se proporcionaron planes de carga.", 
        error: "Datos vacíos." 
      };
    }

    console.log(`[Server Action] Procesando ${plans.length} planes de carga...`);
    console.log("[Server Action] Datos originales recibidos:");
    console.log(JSON.stringify(plans.slice(0, 2), null, 2)); // Solo los primeros 2 para no saturar el log
    
    const supabase = await createClient();
      // Preparar datos para inserción (remover id si viene del Excel ya que Supabase lo generará)
    const plansToInsert = plans.map((plan) => {
      const mappedPlan = {
        status: plan.status,
        type: plan.type,
        reference: plan.reference,
        description: plan.description,
        destination: plan.destination,
        origin_port: plan.originPort, // Mapear camelCase a snake_case
        pieces: plan.pieces,
        weight: plan.weight,
        volume: plan.volume,
        departure_date: plan.departureDate, // Mapear camelCase a snake_case
        arrival_date: plan.arrivalDate, // Mapear camelCase a snake_case
        container: plan.container,
      };

      
      return mappedPlan;
    });

    const { data, error } = await supabase
      .from('load_plans')
      .insert(plansToInsert)
      .select();

    if (error) {
      console.error("[Server Action] Error detallado de Supabase:");
      console.error("Código:", error.code);
      console.error("Mensaje:", error.message);
      console.error("Detalles:", error.details);
      console.error("Hint:", error.hint);
      console.error("Error completo:", JSON.stringify(error, null, 2));      return { 
        success: false, 
        message: "Error al guardar en la base de datos.", 
        error: (error as PostgrestError).message || "Error al guardar los planes de carga"
      };
    }

    return { 
      success: true, 
      message: `Se procesaron ${data.length} planes de carga exitosamente.`,
      data: data as LoadPlanItem[]
    };

  } catch (error) {
    console.error("[Server Action] Error de excepción al crear planes de carga:");
    console.error("Tipo de error:", typeof error);
    console.error("Error completo:", error);
    console.error("Stack trace:", error instanceof Error ? error.stack : 'No stack available');
    
    return { 
      success: false, 
      message: "Error interno del servidor al procesar los planes de carga.",
      error: error instanceof Error ? error.message : "Error desconocido"
    };
  }
}

export async function updateLoadPlan(plan: LoadPlanItem): Promise<ActionResult> {
    try {
        if (!plan.id) {
        return {
            success: false,
            message: "El ID del plan de carga es requerido para actualizar.",
            error: "ID no proporcionado."
        };
        }

        const supabase = await createClient();

        // Preparar datos para actualización
        const updatedPlan = {
        status: plan.status,
        type: plan.type,
        reference: plan.reference,
        description: plan.description,
        destination: plan.destination,
        origin_port: plan.originPort,
        pieces: plan.pieces,
        weight: plan.weight,
        volume: plan.volume,
        departure_date: plan.departureDate,
        arrival_date: plan.arrivalDate,
        container: plan.container,
        };

        const { data, error } = await supabase
        .from('load_plans')
        .update(updatedPlan)
        .eq('id', plan.internalId)
        .select();

        if (error) {
        return {
            success: false,
            message: "Error al actualizar en la base de datos.",
            error: (error as PostgrestError).message || "Error al actualizar el plan de carga"
        };
        }

        return {
        success: true,
        message: `Plan de carga con ID ${plan.id} actualizado exitosamente.`,
        data: data as LoadPlanItem[]
        };

    } catch (error) {
      return {
        success: false,
        message: "Error interno del servidor al actualizar el plan de carga.",
        error: error instanceof Error ? error.message : "Error desconocido"
      };
    }
}

export async function getLoadPlans(): Promise<{ success: boolean; data?: LoadPlanItem[]; error?: string }> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('load_plans')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching load plans:", error);
      return {
        success: false,
        error: (error as PostgrestError).message || "Error al obtener los planes de carga"
      };
    }

    // Mapear de vuelta al formato del frontend si es necesario
    const mappedData = data.map(item => ({
      ...item,
      departureDate: item.departure_date,
      arrivalDate: item.arrival_date,
      originPort: item.origin_port,
    })) as LoadPlanItem[];

    return {
      success: true,
      data: mappedData
    };
  } catch (error) {
    console.error("Error in getLoadPlans:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido"
    };
  }
}
