"use server"

import { createClient } from "@/utils/supabase/server";
import { PostgrestError } from '@supabase/supabase-js';

export interface CotizacionData {
  id?: string;
  company_name: string;
  client_type: "freightAgent" | "endCustomer";
  email: string;
  phone: string;
  operation_type: "import" | "export" | "both";
  negotiation_term: string;
  service: string;
  origin: string;
  destination: string;
  product_type: string;
  merchandise_value?: string;
  cargo_description?: string;
  weight_unit: string;
  total_weight: string;
  package_count: string;
  packaging_unit: string;
  total_volume?: string;
  length_measurement?: string;
  width_measurement?: string;
  height_measurement?: string;
  observations?: string;
  integral_services?: string[];
  status?: "pending" | "revised" | "quoted" | "rejected";
  created_at?: string;
}

export async function submitCotizacion(data: Omit<CotizacionData, "id" | "status" | "created_at">) {
  try {
    const supabase = await createClient();
    
    // Add default pending status to the quote
    const cotizacionWithStatus = {
      ...data
    };
    
    const { data: result, error } = await supabase
      .from('quote')
      .insert(cotizacionWithStatus)
      .select('id')
      .single();

    if (error) {
      console.error("Error submitting quote:", error);
      return { 
        success: false, 
        error: (error as PostgrestError).message || "Error submitting quote data" 
      };
    }

    return { 
      success: true, 
      data: result 
    };
  } catch (error) {
    console.error("Error in submitCotizacion:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred" 
    };
  }
}

export async function getCotizaciones() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('quote')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error fetching quotes:", error);
      return { 
        success: false, 
        error: (error as PostgrestError).message || "Error fetching quotes data" 
      };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error in getCotizaciones:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred" 
    };
  }
}

export async function getCotizacionById(id: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('quote')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error("Error fetching quote:", error);
      return { 
        success: false, 
        error: (error as PostgrestError).message || "Error fetching quote data" 
      };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error in getCotizacionById:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred" 
    };
  }
}

export async function updateCotizacionStatus(id: string, status: string) {
  try {
    console.log("Updating quote status:", id, status);
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('quote')
      .update( status )
      .eq('id', id)
      .select('*')
      .single();

    if (error) {
      console.error("Error updating quote status:", error);
      return { 
        success: false, 
        error: (error as PostgrestError).message || "Error updating quote status" 
      };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error in updateCotizacionStatus:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred" 
    };
  }
}
