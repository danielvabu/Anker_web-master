"use server"

import { createClient } from "@/utils/supabase/server";
import { PostgrestError } from '@supabase/supabase-js';

// Map of country codes to names
const countryCodeToName: Record<string, string> = {
  'CO': 'Colombia',
  'PA': 'Panamá',
  'MX': 'México',
  'CR': 'Costa Rica',
  'GT': 'Guatemala',
  'US': 'Estados Unidos',
  'EC': 'Ecuador',
  'PE': 'Perú',
  'CL': 'Chile',
  'AR': 'Argentina',
  'BR': 'Brasil',
  'VE': 'Venezuela',
  'UY': 'Uruguay',
  'PY': 'Paraguay',
  'BO': 'Bolivia',
  'SV': 'El Salvador',
  'HN': 'Honduras',
  'NI': 'Nicaragua',
  'DO': 'República Dominicana',
  'CU': 'Cuba',
  'PR': 'Puerto Rico',
  'ES': 'España',
  'FR': 'Francia',
  'DE': 'Alemania',
  'IT': 'Italia',
  'GB': 'Reino Unido',
  'NL': 'Países Bajos',
  'CA': 'Canadá',
  'CN': 'China',
  'JP': 'Japón',
  'KR': 'Corea del Sur',
  'IN': 'India',
  'RU': 'Rusia',
  'AU': 'Australia',
  'NZ': 'Nueva Zelanda',
  'ZA': 'Sudáfrica',
  'EG': 'Egipto',
  'MA': 'Marruecos',
  'NG': 'Nigeria',
  'KE': 'Kenia'
};

// Function to convert country code to full name
function getCountryName(countryCode: string): string {
  // If it's already a full name (not a 2-letter code), return as is
  if (countryCode.length > 2) {
    return countryCode;
  }
  
  // Convert code to uppercase and get the full name
  const code = countryCode.toUpperCase();
  return countryCodeToName[code] || countryCode;
}

interface ContactFormData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  country?: string;
  message?: string;
  formType: string;
  [key: string]: unknown;
}

// Define proper types for the lead table data
type LeadData = {
  id: number;
  created_at: string;
} & ContactFormData;

interface ContactFormResponse {
  success: boolean;
  data?: LeadData[] | null;
  error?: PostgrestError | Error | string;
}

export async function submitContactForm(formData: ContactFormData): Promise<ContactFormResponse> {
  try {
    console.log("Server action received data:", formData);
    
    const cleanedData = {
      name: formData.name || "",
      email: formData.email || "",
      phone: formData.phone || "",
      company: formData.company || "",
      country: formData.country ? getCountryName(formData.country) : "",
      message: formData.message || "",
      formType: formData.formType,
    };
    
    console.log("Cleaned data to insert:", cleanedData);
    
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('lead')
      .insert(cleanedData)
      .select();
      
    if (error) {
      console.error("Error saving to Supabase:", error);
      return { 
        success: false, 
        error 
      };
    }
    
    return { 
      success: true, 
      data 
    };
  } catch (error) {
    console.error("Error in server action:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred" 
    };
  }
}

export async function getLeads(): Promise<ContactFormData[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('lead')
    .select('*')
      .order('status', { ascending: true })
    .order('created_at', { ascending: true });


  if (error) {
    console.error("Error fetching leads:", error);
    return [];
  }

  return data;
}

export async function updateStatusLead(id: number, status: string): Promise<ContactFormResponse> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('lead')
    .update({ status })
    .eq('id', id)
    .select();

  if (error) {
    console.error("Error updating lead status:", error);
    return {
      success: false,
      error
    };
  }

  return {
    success: true,
    data
  };
}
