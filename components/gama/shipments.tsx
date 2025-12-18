"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle, FiExternalLink } from "react-icons/fi";

// Interface for Shipment data based on the expected structure from SeaJob/GetJobList API
interface Shipment {
  id: number;
  shipmentNumber: string; // Mapped from bookingNum
  customerName: string; // Mapped from customerName
  origin: string; // Mapped from receiptCity
  destination: string; // Mapped from destinationCity
  status: string; // Mapped from operationalMilestone
  shippingLine: string; // Mapped from carrierName
  cargoType: string; // Mapped from cargoType
  paymentStatus: string; // May not be available, default 'N/A'
  customerRefNo: string; // Mapped from refNo
  carrierBookingNo: string; // Mapped from carrierBookingNo
  totalAmount: number; // May not be available, default 0
  hblNo: string; // Added
  mblNo: string; // Added
  jobNumber: string; // Added
  inquiryNo: string; // Added
  jobStatus: string; // Added for Job Estatus
  // Add other relevant fields if available in the API response
}

// Renamed component to reflect it shows Shipments
export default function ShipmentsPage() {
  // Renamed state variable
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });
  const [isLoading, setIsLoading] = useState(false);

  // Renamed fetch function
  const fetchShipments = async () => {
    try {
      setIsLoading(true);
      setStatusMessage({ message: "Cargando shipments...", type: "info" });

      // API endpoint remains /api/shipments, which now calls the SeaJob endpoint
      const response = await fetch("/api/shipments", { method: "POST" });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Error desconocido al leer respuesta' }));
        // Use the specific error message from the backend if available
        const backendError = typeof errorData.error === 'string' ? errorData.error : 'Sin detalles';
        throw new Error(`Error en la petición: ${response.statusText} - ${backendError}`);
      }

      // Define the expected structure for individual items from the SeaJob/GetJobList API
      // IMPORTANT: Verify these field names against the actual API response
      type AnkerShipmentItem = {
        id: number;
        bookingNum?: string; // Source for Shipment No.
        refNo?: string; // Source for Ref. Cliente
        customerName?: string; // Source for Cliente
        receiptCity?: string; // Source for Origen
        destinationCity?: string; // Source for Destino
        operationalMilestone?: string; // Source for Estado Shipment
        shippingLine?: string; // Source for Línea Naviera / Carrier
        cargoType?: string;
        carrierBookingNo?: string;
        hblNo?: string; // Source for HBL
        mblNo?: string; // Source for MBL
        jobNumber?: string; // Source for JOB
        inquiryNo?: string; // Source for INQUIRY
        jobStatusId?: number; // Source for Job Estatus
        // Fields no longer directly used in table but might be needed:
        jobNo?: string;
        customer?: string;
        originPortName?: string;
        destinationPortName?: string;
        etd?: string;
        eta?: string;
        // jobStatus?: string; // Replaced by jobStatusId
        containerDetails?: string;
        paymentStatus?: string;
        totalAmount?: number | null;
        // Use unknown instead of any for better type safety with index signatures
        [key: string]: unknown; // Keep for flexibility, forces type checks if accessed
      };

      // Define the expected overall API response structure
      type ShipmentApiResponse = {
        allShipments?: AnkerShipmentItem[]; // Key confirmed from previous error
        // Use unknown for the error type, requires type checking before use
        error?: unknown;
        // Use unknown for potential other top-level keys
        [key: string]: unknown;
      };

      const data = (await response.json()) as ShipmentApiResponse;

      // Check for errors returned within the JSON response body
      if (data.error) {
          console.error("API Error in response body:", data.error);
          // Handle unknown error type safely
          const errorMessage = typeof data.error === 'string'
              ? data.error
              : data.error instanceof Error
                  ? data.error.message
                  : JSON.stringify(data.error);
          throw new Error(`Error desde la API de Shipments: ${errorMessage}`);
      }

      // Extract the shipments array using the correct key 'allShipments'
      let shipmentsData: AnkerShipmentItem[];
      const dataKey = 'allShipments';
      // Check if the property exists and is an array
      if (data[dataKey] && Array.isArray(data[dataKey])) {
        // Type assertion is slightly safer here after the check, but ensure the items match AnkerShipmentItem
        shipmentsData = data[dataKey] as AnkerShipmentItem[];
      } else {
        console.error(`Could not find '${dataKey}' array in the response. Found keys:`, Object.keys(data));
        // Attempt to find *any* array in the response for debugging
        const potentialDataKey = Object.keys(data).find(k => Array.isArray(data[k]));
        if (potentialDataKey && Array.isArray(data[potentialDataKey])) {
            console.log(`Found array under key '${potentialDataKey}'. First item:`, (data[potentialDataKey] as unknown[])[0]);
        }
        throw new Error(`Formato de datos de shipments inesperado desde la API (esperaba array en '${dataKey}')`);
      }

      // Transform the API data into the structure needed by the frontend
      const transformado: Shipment[] = shipmentsData.map((item) => {
        let jobStatusText = "N/A"; // Default value
        if (item.jobStatusId === 1) {
          jobStatusText = "Abierto";
        } else if (item.jobStatusId === 2) {
          jobStatusText = "Cerrado";
        }

        return {
          id: item.id,
          shipmentNumber: item.bookingNum || "N/A", // Mapped to Shipment No.
          customerName: item.customerName || "N/A", // Mapped to Cliente
          origin: item.receiptCity || "N/A", // Mapped to Origen
          destination: item.destinationCity || "N/A", // Mapped to Destino
          status: item.operationalMilestone || "N/A", // Mapped to Estado Shipment
          shippingLine: item.shippingLine || "N/A", // Mapped to Línea Naviera / Carrier
          cargoType: item.cargoType || "N/A",
          customerRefNo: item.refNo || "N/A", // Mapped to Ref. Cliente
          carrierBookingNo: item.carrierBookingNo || "N/A",
          hblNo: item.hblNo || "N/A", // Mapped to HBL
          mblNo: item.mblNo || "N/A", // Mapped to MBL
          jobNumber: item.jobNumber || "N/A", // Mapped to JOB
          inquiryNo: item.inquiryNo || "N/A", // Mapped to INQUIRY
          jobStatus: jobStatusText, // Mapped to Job Estatus
          // Fields no longer directly mapped to columns:
          paymentStatus: item.paymentStatus || "N/A",
          totalAmount: typeof item.totalAmount === 'number' ? item.totalAmount : 0,
        };
      });

      // Update state with transformed data
      setShipments(transformado);
      setStatusMessage({ message: "Shipments cargados exitosamente", type: "success" });
    } catch (error: unknown) {
      const errorMsg = error instanceof Error ? error.message : "Desconocido";
      setStatusMessage({ message: `Error al cargar los shipments: ${errorMsg}`, type: "error" });
      console.error("Fetch Shipments Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Fetch data when the component mounts
    fetchShipments();
  }, []);

  // Removed unused formatDate function

  // Removed unused formatCurrency function

  // Update number of columns based on the new structure
  // Counted headers: 15 (Shipment No, Ref Cliente, Carrier Booking, Cliente, Naviera, Origen, Destino, Tipo Carga, HBL, MBL, JOB, INQUIRY, Job Estatus, Estado Shipment, Tracking)
  const numberOfColumns = 15;

  return (
    // Replaced <main> with <div> as suggested previously
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
      <div className="max-w-full mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">
            Mis Shipments
          </h1>
          <button
            onClick={fetchShipments}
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
        {/* Status Message Display */}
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
        {/* Shipments Table Container */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-x-auto">
          <table className="min-w-full dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-gray-700">
              {/* Updated Table Headers */}
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Shipment No.
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Ref. Cliente
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Carrier Booking No.
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Cliente
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Naviera / Carrier
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Origen
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Destino
                </th>
                 {/* Removed ETD, ETA, Contenedores */}
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Tipo Carga
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  HBL {/* Added Header */}
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  MBL {/* Added Header */}
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  JOB {/* Added Header */}
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  INQUIRY {/* Added Header */}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Job Estatus {/* Added Header */}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Estado Shipment {/* Updated Header Source */}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Tracking {/* Added Header */}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {/* Map over shipments state */}
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  {/* Updated data cell mappings */}
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.shipmentNumber} {/* Uses bookingNum */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.customerRefNo} {/* Uses refNo */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.carrierBookingNo}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.customerName} {/* Uses customerName */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.shippingLine} {/* Uses carrierName */}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.origin} {/* Uses receiptCity */}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.destination} {/* Uses destinationCity */}
                  </td>
                   {/* Removed ETD, ETA, Contenedores cells */}
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.cargoType}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.hblNo} {/* Added Cell */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.mblNo} {/* Added Cell */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.jobNumber} {/* Added Cell */}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.inquiryNo} {/* Added Cell */}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                      shipment.jobStatus === "Abierto"
                        ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200"
                        : shipment.jobStatus === "Cerrado"
                          ? "bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                    }`}>
                      {shipment.jobStatus}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.status} {/* Uses operationalMilestone */}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {shipment.jobNumber && shipment.jobNumber !== "N/A" ? (
                      <a
                        href={`https://portal.ankerlogistica.com/public/trackShipment?searchValue=${encodeURIComponent(shipment.jobNumber)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Track ${shipment.jobNumber}`}
                        className="inline-flex items-center justify-center p-2 rounded-md text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiExternalLink className="h-5 w-5" />
                        {/* Optional: Add text <span className="ml-1">Tracking</span> */}
                      </a>
                    ) : (
                      <span className="text-gray-400 dark:text-gray-500">-</span> // Show dash if no job number
                    )}
                  </td>
                </tr>
              ))}
              {/* Empty state message */}
              {shipments.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={numberOfColumns} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    No hay shipments para mostrar.
                  </td>
                </tr>
              )}
              {/* Loading state indicator */}
               {isLoading && (
                <tr>
                  <td colSpan={numberOfColumns} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex justify-center items-center">
                      <FiRefreshCw className="animate-spin mr-2" />
                      Cargando shipments...
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}