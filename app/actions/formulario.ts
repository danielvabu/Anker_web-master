"use server"

import { createClient } from "@/utils/supabase/server"; // Uncommented
import { PostgrestError } from '@supabase/supabase-js'; // Uncommented
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Define tu dirección de envío verificada
const verifiedFromAddress = 'formularios@ankerlogistica.com';

const insideSalesMap: { [key: string]: string } = {
  "Steven Gonzalez": "customer.med@ankerlogistica.com",
  "Ricardo Valderrama": "customer1.med@ankerlogistica.com",
  "Alexandra Cely": "customer11@ankerlogistica.com",
  "Marisol Nuñez": "customer1@ankerlogistica.com",
  "Natalia Peralta": "customer2@ankerlogistica.com",
  "Tatiana Arenas": "customer3@ankerlogistica.com",
  "Julian Lopez": "customer5@ankerlogistica.com",
  "Nancy Lorena Lopez Monroy": "customer6@ankerlogistica.com",
  "Edwin Arevalo": "customer7@ankerlogistica.com",
  "Yulieth Alejandra Huertas Ortiz": "customer8@ankerlogistica.com",
  "Sofia Torres Estupiñan": "customer9@ankerlogistica.com",
  "Eliana Nayeli Caycedo Castaño": "customer13@ankerlogistica.com",
  "Paula Rueda": "customer14@ankerlogistica.com",
  "Adrian Felipe Mendez": "customer15@ankerlogistica.com",
  "Santiago Ramos": "davidramosamerica@gmail.com",
  "Carolina Rueda": "dircomercial@ankerlogistica.com",
};

// --- ADD commercial map ---
const commercialMap: { [key: string]: string } = {
    "Oscar Ivan Agudelo Hernandez": "comercial2@ankerlogistica.com",
    "Yohana Rodriguez Sandoval": "comercial3@ankerlogistica.com",
    "Sofia Cely": "comercial7@ankerlogistica.com",
    "Katherine Esguerra": "comercial6@ankerlogistica.com",
    "William Moreno": "comercial9@ankerlogistica.com",
    "Andrea Segura": "comercial11@ankerlogistica.com",
    "Gizelle Bonilla": "comercial10@ankerlogistica.com",
    "Sandra Gomez": "dirmedellin@ankerlogistica.com",
    "Stevens Ruiz": "comercialmed1@ankerlogistica.com",
    "Carolina Rueda": "dircomercial@ankerlogistica.com",
    "Natalia Peralta": "customer2@ankerlogistica.com",
    "Julian Lopez": "customer5@ankerlogistica.com",
    "Tatiana Arenas": "customer3@ankerlogistica.com",
};
// --- END ADD commercial map ---


export interface CommercialFormData {
  companyName: string;
  contactName: string;
  industrySector: string;
  cargoVolume: string;
  transportModes: string[];
  clientCategory: string;
  creditRequested: string;
  creditDays?: string;
  originPort: string;
  destinationPort: string;
  loadTypes: string[];
  serviceMode: string;
  shippingFrequency: string;
  logisticChallenges: string;
  additionalServices: string[];
  additionalServicesObservation: string;
  transitTime: string;
  followUpPlan: string;
  competitorCompanies: string;
  competitorStrengths: string;
  competitorDifferentials: string;
  nextFollowUpDate: string;
  closingStrategy: string;
  insideSalesResponsible: string;
  commercialResponsible: string;
}

// Type for data returned from Supabase insert
type SupabaseSavedData = CommercialFormData & { id: number };
// Type used by the email function (needs id)
type SavedDataType = { id?: string | number };

function formatFormDataToHtml(formData: CommercialFormData, savedData: SavedDataType): string {
  const transportModesStr = formData.transportModes.join(', ') || 'N/A';
  const loadTypesStr = formData.loadTypes.join(', ') || 'N/A';
  const additionalServicesStr = formData.additionalServices.join(', ') || 'N/A';

  return `
    <h1>Nuevo Formulario de Visita Comercial Recibido</h1>
    <p>Se ha recibido un nuevo formulario con la siguiente información:</p>
    <hr>
    <h2>Datos del Cliente</h2>
    <ul>
      <li><strong>Empresa:</strong> ${formData.companyName}</li>
      <li><strong>Contacto:</strong> ${formData.contactName}</li>
      <li><strong>Industria/Sector:</strong> ${formData.industrySector || 'N/A'}</li>
      <li><strong>Volumen de Carga:</strong> ${formData.cargoVolume || 'N/A'}</li>
      <li><strong>Modos de Transporte:</strong> ${transportModesStr}</li>
      <li><strong>Categoría Cliente:</strong> ${formData.clientCategory}</li>
      <li><strong>Solicita Crédito:</strong> ${formData.creditRequested}</li>
      ${formData.creditRequested === 'SI' ? `<li><strong>Días de Crédito:</strong> ${formData.creditDays || 'N/A'}</li>` : ''}
    </ul>
    <hr>
    <h2>Detalles Logística Actual</h2>
    <ul>
      <li><strong>Puerto Origen:</strong> ${formData.originPort || 'N/A'}</li>
      <li><strong>Puerto Destino:</strong> ${formData.destinationPort || 'N/A'}</li>
      <li><strong>Tipos de Carga:</strong> ${loadTypesStr}</li>
      <li><strong>Modo Servicio:</strong> ${formData.serviceMode || 'N/A'}</li>
      <li><strong>Frecuencia Envíos:</strong> ${formData.shippingFrequency || 'N/A'}</li>
      <li><strong>Retos Logísticos:</strong> ${formData.logisticChallenges || 'N/A'}</li>
    </ul>
    <hr>
    <h2>Servicios Adicionales</h2>
    <ul>
      <li><strong>Servicios Requeridos:</strong> ${additionalServicesStr}</li>
      <li><strong>Observaciones:</strong> ${formData.additionalServicesObservation || 'N/A'}</li>
    </ul>
    <hr>
    <h2>Expectativas Cliente</h2>
    <ul>
      <li><strong>Tiempo Tránsito Esperado:</strong> ${formData.transitTime || 'N/A'}</li>
    </ul>
    <hr>
    <h2>Conclusiones y Próximos Pasos</h2>
    <ul>
      <li><strong>Plan de Seguimiento:</strong> ${formData.followUpPlan || 'N/A'}</li>
    </ul>
    <hr>
    <h2>Análisis Competencia</h2>
    <ul>
      <li><strong>Empresas Actuales:</strong> ${formData.competitorCompanies || 'N/A'}</li>
      <li><strong>Puntos Fuertes Competencia:</strong> ${formData.competitorStrengths || 'N/A'}</li>
      <li><strong>Diferenciales Competencia:</strong> ${formData.competitorDifferentials || 'N/A'}</li>
    </ul>
    <hr>
    <h2>Próximas Acciones</h2>
    <ul>
      <li><strong>Próximo Seguimiento:</strong> ${formData.nextFollowUpDate}</li>
      <li><strong>Comercial Asignado:</strong> ${formData.commercialResponsible}</li>
      <li><strong>Inside Sales Asignado:</strong> ${formData.insideSalesResponsible}</li>
      <li><strong>Estrategia Cierre:</strong> ${formData.closingStrategy || 'N/A'}</li>
    </ul>
    <hr>
    <p><em>ID del registro en Base de Datos: ${savedData?.id || 'N/A'}</em></p> {/* Removed (Prueba sin DB) */}
  `;
}


export async function submitCommercialForm(formData: CommercialFormData) {
  try {
    // --- Bloque Supabase ---
    const supabase = await createClient();
    const { data: saveData, error: dbError } = await supabase
      .from('commercial_forms')
      .insert(
          {
              company_name: formData.companyName,
              contact_name: formData.contactName,
              industry_sector: formData.industrySector,
              cargo_volume: formData.cargoVolume,
              transport_modes: formData.transportModes,
              client_category: formData.clientCategory,
              credit_requested: formData.creditRequested,
              // Ensure creditDays is null if empty or not 'SI'
              credit_days: formData.creditRequested === 'SI' && formData.creditDays ? parseInt(formData.creditDays.toString()) : null,
              origin_port: formData.originPort,
              destination_port: formData.destinationPort,
              load_types: formData.loadTypes,
              service_mode: formData.serviceMode,
              shipping_frequency: formData.shippingFrequency,
              logistic_challenges: formData.logisticChallenges,
              additional_services: formData.additionalServices,
              additional_services_observation: formData.additionalServicesObservation,
              transit_time: formData.transitTime,
              follow_up_plan: formData.followUpPlan,
              competitor_companies: formData.competitorCompanies,
              competitor_strengths: formData.competitorStrengths,
              competitor_differentials: formData.competitorDifferentials,
              next_follow_up_date: formData.nextFollowUpDate,
              closing_strategy: formData.closingStrategy,
              inside_sales_responsible: formData.insideSalesResponsible,
              commercial_responsible: formData.commercialResponsible,
          }
      )
      .select()
      .single<SupabaseSavedData>(); // Use the defined type here

    if (dbError) {
      console.error("Error saving commercial form to Supabase:", dbError);
      // Use PostgrestError type for more specific error handling if needed
      return {
        success: false,
        error: (dbError as PostgrestError).message || "Error saving the form data"
      };
    }
    // --- Fin del bloque Supabase ---

    // --- Simulación de datos guardados (REMOVED) ---
    // type SimulatedSavedData = CommercialFormData & { id: string };
    // const mockSaveData = { id: `test-${Date.now()}` };
    // const savedData: SimulatedSavedData = { ...formData, id: mockSaveData.id.toString() };
    // --- Fin de la simulación ---


    // --- Lógica para enviar correo con Resend ---
    const insideSalesRepName = formData.insideSalesResponsible;
    const insideSalesEmail = insideSalesMap[insideSalesRepName]; // Get Inside Sales email

    const commercialRepName = formData.commercialResponsible;
    const commercialEmail = commercialMap[commercialRepName]; // Get Commercial email

    // Build the recipient list
    const recipients: string[] = [];
    if (insideSalesEmail) {
        recipients.push(insideSalesEmail);
    } else {
        console.warn(`No se encontró email para Inside Sales: ${insideSalesRepName}.`);
    }

    if (commercialEmail) {
        recipients.push(commercialEmail);
    } else {
        console.warn(`No se encontró email para Comercial: ${commercialRepName}.`);
    }

    // Send email only if there's at least one valid recipient and data was saved
    if (recipients.length > 0 && saveData) { // Use saveData from Supabase
      try {
        // Pass saveData (which includes the real ID) to the formatting function
        const emailHtmlBody = formatFormDataToHtml(formData, saveData); // Use real saveData

        console.log(`Intentando enviar correo a: ${recipients.join(', ')}`);
        console.log(`Desde: ${verifiedFromAddress}`);

        const { data: emailData, error: emailError } = await resend.emails.send({
          from: verifiedFromAddress,
          to: recipients,
          subject: `Nuevo Formulario Comercial - ${formData.companyName}`, // Removed indicator
          html: emailHtmlBody,
        });

        if (emailError) {
          console.error(`Error al enviar correo a ${recipients.join(', ')} usando Resend:`, emailError);
          // Decide if the whole process should fail if email fails
          // return { success: false, error: `Email sending failed: ${emailError.message}` };
        } else {
          console.log(`Correo enviado exitosamente a ${recipients.join(', ')}. ID: ${emailData?.id}`);
        }

      } catch (emailCatchError) {
        console.error(`Excepción al intentar enviar correo a ${recipients.join(', ')}:`, emailCatchError);
        // Decide if the whole process should fail if email fails
        // return { success: false, error: "Exception during email sending" };
      }
    } else if (recipients.length === 0) {
        console.warn(`No se encontraron destinatarios válidos. No se envió correo.`);
    } else if (!saveData) { // Check real saveData
        console.warn(`No hay datos guardados de Supabase para enviar por correo.`);
    }
    // --- Fin de la lógica para enviar correo ---

    // Return success with the actual saved data from Supabase
    return { success: true, data: saveData }; // Return real saveData

  } catch (error) {
    console.error("Error general en submitCommercialForm:", error); // Removed indicator
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unexpected server error occurred" // More generic error
    };
  }
}