"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

// Interface for Booking data based on the provided JSON
interface Booking {
  id: number;
  bookingNumber: string; // brNumber
  customerName: string; // customer
  origin: string; // pickupLocationCountry
  destination: string; // deliveryLocationCountry
  etd: string; // sailingDate
  eta: string; // No direct ETA in the sample
  status: string; // bookingStatus
  shippingLine: string; // shippingLine
  containerCount: string; // containerCount
  cargoType: string; // cargoType
  paymentStatus: string; // paymentStatus
  customerRefNo: string; // customerRefNo
  carrierBookingNo: string; // carrierBookingNo
  totalAmount: number; // totalAmount
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });
  const [isLoading, setIsLoading] = useState(false);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      setStatusMessage({ message: "Cargando bookings...", type: "info" });

      const response = await fetch("/api/bookings", { method: "POST" });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Error desconocido al leer respuesta' }));
        throw new Error(`Error en la petición: ${response.statusText} - ${errorData.error || 'Sin detalles'}`);
      }

      // Define the expected structure from the Anker API based on the provided JSON
      type AnkerBookingItem = {
        id: number;
        brNumber?: string;
        customer?: string;
        pickupLocationCountry?: string;
        deliveryLocationCountry?: string;
        sailingDate?: string;
        bookingStatus?: string;
        shippingLine?: string;
        containerCount?: string;
        cargoType?: string;
        paymentStatus?: string;
        customerRefNo?: string;
        carrierBookingNo?: string;
        totalAmount?: number | null; // Allow null from API
        [key: string]: unknown; // Use unknown instead of any for better type safety
      };

      // Adjust the API response type to expect 'bookingRes'
      type BookingApiResponse = {
          bookingRes?: AnkerBookingItem[]; // Use the correct key 'bookingRes'
          [key: string]: unknown; // Use unknown instead of any
      };

      const data = (await response.json()) as BookingApiResponse;

      if (data.error) {
          console.error("API Error in response:", data.error);
          throw new Error(`Error desde la API de Bookings: ${JSON.stringify(data.error)}`);
      }

      // Extract the bookings array using the correct key 'bookingRes'
      let bookingsData: AnkerBookingItem[];
      if (data.bookingRes && Array.isArray(data.bookingRes)) {
        bookingsData = data.bookingRes;
      } else {
        console.error("Could not find 'bookingRes' array in the response:", data);
        throw new Error("Formato de datos de bookings inesperado desde la API (esperaba 'bookingRes')");
      }

      // Updated transformation logic to match the actual JSON fields and add new ones
      const transformado: Booking[] = bookingsData.map((item) => ({
        id: item.id,
        bookingNumber: item.brNumber || "N/A",
        customerName: item.customer || "N/A",
        origin: item.pickupLocationCountry || "N/A",
        destination: item.deliveryLocationCountry || "N/A",
        etd: item.sailingDate || "N/A",
        eta: "N/A", // No direct ETA field in the sample JSON
        status: item.bookingStatus || "N/A",
        shippingLine: item.shippingLine || "N/A",
        containerCount: item.containerCount || "N/A",
        cargoType: item.cargoType || "N/A",
        paymentStatus: item.paymentStatus || "N/A",
        customerRefNo: item.customerRefNo || "N/A",
        carrierBookingNo: item.carrierBookingNo || "N/A",
        // Ensure totalAmount is always a number, defaulting to 0 if null, undefined, or not a number
        totalAmount: typeof item.totalAmount === 'number' ? item.totalAmount : 0,
      }));

      setBookings(transformado);
      setStatusMessage({ message: "Bookings cargados exitosamente", type: "success" });
    } catch (error: unknown) {
      const errorMsg = error instanceof Error ? error.message : "Desconocido";
      setStatusMessage({ message: `Error al cargar los bookings: ${errorMsg}`, type: "error" });
      console.error("Fetch Bookings Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString || dateString === "N/A") return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString("es-CO", {
        year: 'numeric', month: '2-digit', day: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  // Function to format currency - Added check for valid number
  const formatCurrency = (amount: number | null | undefined) => {
    // Check if amount is a valid number before formatting
    if (typeof amount !== 'number' || isNaN(amount)) {
      // Return a default value or an empty string if amount is not valid
      return 'N/A'; // Or return '$0.00' or '' depending on preference
    }
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' }); // Adjust locale and currency as needed
  };


  // Determine the number of columns for colSpan based on headers
  const numberOfColumns = 13; // Updated count: 12 + 1 new column

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
      <div className="max-w-full mx-auto px-4 py-12"> {/* Changed max-w-7xl to max-w-full for wider tables */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">
            Mis Bookings
          </h1>
          <button
            onClick={fetchBookings}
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
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-x-auto">
          <table className="min-w-full dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-gray-700">
              {/* Adjusted table headers based on available data */}
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Booking No. (BR)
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
                  Línea Naviera
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Origen
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Destino
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  ETD / Sailing Date
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Contenedores
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Tipo Carga
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Estado Pago
                </th>
                 <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Monto Total
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                  Estado Booking
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {/* Updated table body rendering for bookings */}
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.bookingNumber}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.customerRefNo}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.carrierBookingNo}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.customerName}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.shippingLine}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.origin}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.destination}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {formatDate(booking.etd)}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.containerCount}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.cargoType}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.paymentStatus}
                  </td>
                   <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap text-right"> {/* Align currency right */}
                    {/* Call the updated formatCurrency function */}
                    {formatCurrency(booking.totalAmount)}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {booking.status}
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={numberOfColumns} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    No hay bookings para mostrar.
                  </td>
                </tr>
              )}
               {isLoading && (
                <tr>
                  <td colSpan={numberOfColumns} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex justify-center items-center">
                      <FiRefreshCw className="animate-spin mr-2" />
                      Cargando bookings...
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