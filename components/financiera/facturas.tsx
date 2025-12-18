"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle, FiFilter } from "react-icons/fi";

// Renamed interface and updated properties for Invoices
interface Factura {
  id: number;
  invoice_number: string;   // Número de la factura (e.g., name or number field from Odoo)
  customer: string;         // Cliente (invoice_partner_display_name)
  invoice_date: string;     // Fecha de la factura (e.g., invoice_date or date_invoice)
  due_date: string;         // Fecha de vencimiento (e.g., invoice_date_due or date_due)
  total_amount: number;     // Monto total (amount_total_signed)
  amount_residual: number;  // Monto pendiente (amount_residual_signed)
  state: string;            // Estado original de Odoo (se mantiene por si acaso)
  currency: string;         // Moneda (currency_id.display_name) - Se sigue obteniendo pero no se muestra por defecto
  journal: string;          // Diario (team_id.display_name - assuming this is the intended journal) - Kept in data, removed from display
  company: string;          // Compañía (company_id)
}

// Renamed component
export default function FacturasPage() {
  // Renamed state variable
  const [facturas, setFacturas] = useState<Factura[]>([]);
  // Add filter state
  const [filtroEstado, setFiltroEstado] = useState<'todas' | 'pagadas' | 'sin_pagar'>('todas');
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });
  const [isLoading, setIsLoading] = useState(false);

  // Updated fetch function name and logic
  const fetchFacturas = async () => {
    try {
      setIsLoading(true);
      // Updated status message
      setStatusMessage({ message: "Cargando facturas...", type: "info" });
      // *** IMPORTANT: Update the API endpoint to fetch invoices ***
      // Use the new API route
      const response = await fetch("/api/clientes", { method: "GET" }); // <-- ADJUSTED ENDPOINT
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Error desconocido al leer respuesta' }));
        throw new Error(`Error en la petición: ${response.statusText} - ${errorData.error || 'Sin detalles'}`);
      }

      // Adjusted OdooItem type for potential invoice fields based on route.ts
      type OdooInvoiceItem = {
        id: number;
        name?: string; // Número Factura
        invoice_partner_display_name?: string; // Cliente
        invoice_date?: string; // Fecha Factura
        invoice_date_due?: string; // Fecha Vencimiento
        amount_total_signed?: number; // Total
        amount_residual_signed?: number; // Pendiente
        state?: string; // Estado original de Odoo
        currency_id?: { display_name?: string }; // Moneda
        team_id?: { display_name?: string }; // Diario (assuming team_id is used for journal)
        company_id?: { id?: number }; // Compañía
        // Add other relevant fields if needed from the route.ts specification
      };

      // Adjust based on the actual structure returned by /api/clientes
      // It seems the structure is { result: { records: [...] } }
      type OdooResponse = {
          result?: {
              records?: OdooInvoiceItem[];
              length?: number; // Odoo often includes length
          };
          error?: unknown; // Handle potential Odoo errors
      };


      const data = (await response.json()) as OdooResponse;

      // Check for Odoo-level errors
      if (data.error) {
          console.error("Odoo API Error:", data.error);
          throw new Error(`Error desde Odoo: ${JSON.stringify(data.error)}`);
      }


      let facturasData: OdooInvoiceItem[];
      if (data.result && Array.isArray(data.result.records)) {
        facturasData = data.result.records;
      } else {
        console.error("Unexpected data format received:", data);
        throw new Error("Formato de datos inesperado desde la API");
      }

      // Updated transformation logic to match fields from route.ts
      const transformado: Factura[] = facturasData.map((item) => ({
        id: item.id,
        // Adjust field names based on your actual Odoo API response from route.ts
        invoice_number: item.name || "N/A",
        customer: item.invoice_partner_display_name || "N/A", // Use invoice_partner_display_name
        invoice_date: item.invoice_date || "N/A",
        due_date: item.invoice_date_due || "N/A",
        total_amount: Number(item.amount_total_signed) || 0, // Use amount_total_signed
        amount_residual: Number(item.amount_residual_signed) || 0, // Use amount_residual_signed
        state: item.state || "N/A", // Keep original state if needed elsewhere
        currency: item.currency_id?.display_name || "N/A",
        journal: item.team_id?.display_name || "N/A", // Assuming team_id is the journal
        company: item.company_id?.id ? String(item.company_id.id) : "N/A", // Extract company ID if needed
      }));

      // Updated state setter
      setFacturas(transformado);
      // Updated success message
      setStatusMessage({ message: "Facturas cargadas exitosamente", type: "success" });
    } catch (error: unknown) {
      const errorMsg = error instanceof Error ? error.message : "Desconocido";
      // Updated error message
      setStatusMessage({ message: `Error al cargar las facturas: ${errorMsg}`, type: "error" });
      console.error("Fetch Facturas Error:", error); // Log the full error
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Call the updated fetch function
    fetchFacturas();
  }, []);

  // Filter facturas based on payment status
  const facturasFiltradas = facturas.filter((factura) => {
    if (filtroEstado === 'todas') return true;
    const isPaid = factura.amount_residual <= 0;
    if (filtroEstado === 'pagadas') return isPaid;
    if (filtroEstado === 'sin_pagar') return !isPaid;
    return true;
  });

  const formatNumber = (num: number) =>
    num.toLocaleString("es-CO", { style: 'currency', currency: 'COP', minimumFractionDigits: 2, maximumFractionDigits: 2 }); // Use COP or adjust currency

  // Function to format date (optional, adjust as needed)
  const formatDate = (dateString: string) => {
    if (!dateString || dateString === "N/A") return "N/A";
    try {
      // Assuming dateString is in 'YYYY-MM-DD' format
      const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues
      if (isNaN(date.getTime())) return dateString; // Return original if invalid date
      return date.toLocaleDateString("es-CO", {
        year: 'numeric', month: '2-digit', day: '2-digit'
      });
    } catch { // Removed unused variable 'e'
      return dateString; // Return original if formatting fails
    }
  };

   // Removed getStateDisplay function


  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 py-12"> {/* Increased max-width further */}
        {/* Encabezado y botón actualizar */}
        <div className="flex items-center justify-between mb-6">
          {/* Updated title */}
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">
            Facturas Cliente
          </h1>
          <button
            // Call the updated fetch function
            onClick={fetchFacturas}
            disabled={isLoading}
            className={`flex items-center px-4 py-2 rounded-md font-medium transition-colors ${
              isLoading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <FiRefreshCw className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? "Cargando..." : "Actualizar"}
          </button>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-2 mb-6">
          <FiFilter className="text-gray-500 dark:text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Filtrar por estado:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setFiltroEstado('todas')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                filtroEstado === 'todas'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Todas ({facturas.length})
            </button>
            <button
              onClick={() => setFiltroEstado('pagadas')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                filtroEstado === 'pagadas'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Pagadas ({facturas.filter(f => f.amount_residual <= 0).length})
            </button>
            <button
              onClick={() => setFiltroEstado('sin_pagar')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                filtroEstado === 'sin_pagar'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Sin Pagar ({facturas.filter(f => f.amount_residual > 0).length})
            </button>
          </div>
        </div>

        {/* Mensaje de estado */}
        {statusMessage.message && (
          <div className={`flex items-center mb-4 p-3 rounded-md ${
            statusMessage.type === "success"
              ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
              : statusMessage.type === "error"
              ? "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300"
              : "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
          }`}>
            {statusMessage.type === "success" && <FiCheckCircle className="mr-2 flex-shrink-0" />}
            {statusMessage.type === "error" && <FiAlertCircle className="mr-2 flex-shrink-0" />}
            <p className="break-words">{statusMessage.message}</p>
          </div>
        )}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-x-auto"> {/* Added overflow-x-auto */}
          <table className="min-w-full dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-gray-700">
              {/* Updated table headers */}
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Número Factura
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Cliente
                </th>
                {/* Removed Diario/Equipo header */}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Fecha Factura
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Fecha Vencimiento
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Estado
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Total
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Pendiente
                </th>
                {/* Added Acción header */}
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {/* Updated table body rendering to use filtered facturas */}
              {facturasFiltradas.map((factura) => {
                 // Determine payment status based on amount_residual
                 const isPaid = factura.amount_residual <= 0;
                 const paymentStatusText = isPaid ? 'Pagado' : 'Sin Pagar';
                 const paymentStatusColor = isPaid
                   ? 'text-green-600 dark:text-green-400'
                   : 'text-red-600 dark:text-red-400'; // Or use orange: 'text-orange-600 dark:text-orange-400'

                 return (
                    <tr key={factura.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        {factura.invoice_number}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        {factura.customer}
                      </td>
                      {/* Removed Diario/Equipo cell */}
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        {formatDate(factura.invoice_date)}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        {formatDate(factura.due_date)}
                      </td>
                      {/* Updated State column based on payment status */}
                      <td className={`px-4 py-4 text-sm font-medium whitespace-nowrap ${paymentStatusColor}`}>
                         {paymentStatusText}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 text-right whitespace-nowrap">
                        {formatNumber(factura.total_amount)}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 text-right whitespace-nowrap">
                        {formatNumber(factura.amount_residual)}
                      </td>
                      {/* Added Acción cell with conditional button */}
                      <td className="px-4 py-4 text-sm text-center whitespace-nowrap">
                        {!isPaid && (
                          <a
                            href="https://ankerlogistica.com/credibanco/"
                            target="_blank" // Open in new tab
                            rel="noopener noreferrer" // Security best practice
                            className="inline-block px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                          >
                            Pagar
                          </a>
                        )}
                      </td>
                    </tr>
                 );
              })}
              {/* Updated total row to use filtered facturas */}
              {facturasFiltradas.length > 0 && (
                <tr className="bg-gray-100 dark:bg-gray-700 font-bold">
                  {/* Adjusted colSpan */}
                  <td colSpan={5} className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 text-right">
                    Total
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 text-right whitespace-nowrap">
                    {formatNumber(facturasFiltradas.reduce((sum, f) => sum + f.total_amount, 0))}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 text-right whitespace-nowrap">
                    {formatNumber(facturasFiltradas.reduce((sum, f) => sum + f.amount_residual, 0))}
                  </td>
                  {/* Empty cell for the Acción column in the total row */}
                  <td className="px-4 py-4"></td>
                </tr>
              )}
              {/* Updated empty state message to use filtered facturas */}
              {facturasFiltradas.length === 0 && !isLoading && (
                <tr>
                  {/* Adjusted colSpan */}
                  <td colSpan={8} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    {filtroEstado === 'todas' 
                      ? "No hay facturas para mostrar."
                      : `No hay facturas ${filtroEstado === 'pagadas' ? 'pagadas' : 'sin pagar'} para mostrar.`
                    }
                  </td>
                </tr>
              )}
               {isLoading && (
                <tr>
                  {/* Adjusted colSpan */}
                  <td colSpan={8} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex justify-center items-center">
                      <FiRefreshCw className="animate-spin mr-2" />
                      Cargando facturas...
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}