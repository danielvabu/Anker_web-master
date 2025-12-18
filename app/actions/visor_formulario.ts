"use server"

import { createClient } from "@/utils/supabase/server";
import { PostgrestError } from '@supabase/supabase-js';

// Update this interface to match the data saved in formulario.ts
export interface FormularioData {
  company_name: string; // Match DB column names
  contact_name: string;
  industry_sector: string;
  cargo_volume: string;
  transport_modes: string[];
  client_category: string; // Added
  credit_requested: string; // Added
  credit_days?: number; // Added (number type)
  origin_port: string; // Added
  destination_port: string; // Added
  load_types: string[];
  service_mode: string;
  shipping_frequency: string;
  logistic_challenges: string;
  additional_services: string[]; // Added
  additional_services_observation: string; // Added
  transit_time: string;
  follow_up_plan: string;
  competitor_companies: string;
  competitor_strengths: string;
  competitor_differentials: string;
  next_follow_up_date: string;
  closing_strategy: string;
  inside_sales_responsible: string; // Added
  commercial_responsible: string; // Added
  created_at?: string; // Keep if needed

  // Remove fields that are no longer saved:
  // originDestinations?: string;
  // specialRequirements?: string;
  // expectedServiceLevel?: string;
  // detectedOpportunities?: string;
  // offeredServices?: string;
  // competitorRelationshipTime?: string;
  // competitorWeaknesses?: string;
  // valueProposition?: string;
  // competitiveServices?: string;
  // commercialProposal?: string;
  // followUpResponsible?: string; // Replaced by inside_sales_responsible and commercial_responsible
}

export async function getFormularios() {
  try {
    const supabase = await createClient();
    // Select specific columns if needed, or '*' if the interface matches all columns
    const { data, error } = await supabase
      .from('commercial_forms')
      .select('*') // Ensure this selects all columns defined in the updated FormularioData
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching commercial forms:", error);
      return {
        success: false,
        error: (error as PostgrestError).message || "Error fetching form data"
      };
    }

    // Cast the data to the updated interface type
    return { success: true, data: data as FormularioData[] };
  } catch (error) {
    console.error("Error in getFormularios:", error);
    return {
      success: false,
      error: "An unexpected error occurred"
    };
  }
}

// Opcional: Función para obtener un formulario específico por ID
export async function getFormularioById(id: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('commercial_forms')
      .select('*') // Ensure this selects all columns defined in the updated FormularioData
      .eq('id', id)
      .single();

    if (error) {
      console.error("Error fetching commercial form:", error);
      return {
        success: false,
        error: (error as PostgrestError).message || "Error fetching form data"
      };
    }

    // Cast the data to the updated interface type
    return { success: true, data: data as FormularioData };
  } catch (error) {
    console.error("Error in getFormularioById:", error);
    return {
      success: false,
      error: "An unexpected error occurred"
    };
  }
}