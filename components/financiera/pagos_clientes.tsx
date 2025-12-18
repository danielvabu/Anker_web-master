"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

interface PagoCliente {
  id: number;
  name: string;            // Identificador o nombre del voucher
  voucher_type: string;    // Se mostrará como "Pago" o "Anticipo" según corresponda
  journal: string;         // Diario (journal_id.display_name)
  partner: string;         // Cliente (partner_id.display_name)
  company: string;         // Representación de la compañía (company_id, según convenga)
  amount: number;          // Monto (amount)
  amount_voucher: number;  // Monto del voucher (amount_voucher)
  state: string;           // Estado (state)
  currency: string;        // Moneda (currency_id.display_name)
  date: string;            // Fecha (date)
}

export default function PagosClientesPage() {
  const [pagos, setPagos] = useState<PagoCliente[]>([]);
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });
  const [isLoading, setIsLoading] = useState(false);

  const fetchPagos = async () => {
    try {
      setIsLoading(true);
      setStatusMessage({ message: "Cargando pagos clientes...", type: "info" });

      const response = await fetch("/api/odoo/pagos_clientes", { method: "GET" });
      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.statusText}`);
      }

      type OdooItem = {
        id: number;
        name?: string;
        voucher_type?: string;
        journal_id?: { display_name?: string };
        partner_id?: { display_name?: string };
        company_id?: unknown;
        amount?: number;
        amount_voucher?: number;
        state?: string;
        currency_id?: { display_name?: string };
        date?: string;
      };

      type OdooResponse =
        | { result: OdooItem[] }
        | { result: { records: OdooItem[] } };

      const data = (await response.json()) as OdooResponse;

      let pagosData: OdooItem[];
      if (Array.isArray(data.result)) {
        pagosData = data.result;
      } else if (
        data.result &&
        Array.isArray((data.result as { records: OdooItem[] }).records)
      ) {
        pagosData = (data.result as { records: OdooItem[] }).records;
      } else {
        throw new Error("Formato de datos inesperado");
      }

      const transformado: PagoCliente[] = pagosData.map((item) => ({
        id: item.id,
        name: item.name || "N/A",
        voucher_type:
          item.voucher_type === "voucher"
            ? "Pago"
            : item.voucher_type === "advance"
            ? "Anticipo"
            : item.voucher_type || "N/A",
        journal: item.journal_id?.display_name || "N/A",
        partner: item.partner_id?.display_name || "N/A",
        company: item.company_id ? String(item.company_id) : "N/A",
        amount: Number(item.amount) || 0,
        amount_voucher: Number(item.amount_voucher) || 0,
        state: item.state || "N/A",
        currency: item.currency_id?.display_name || "N/A",
        date: item.date || "N/A",
      }));

      setPagos(transformado);
      setStatusMessage({
        message: "Pagos cargados exitosamente",
        type: "success",
      });
    } catch (error: unknown) {
      const errorMsg =
        error instanceof Error ? error.message : "Desconocido";
      setStatusMessage({
        message: `Error al cargar los pagos: ${errorMsg}`,
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPagos();
  }, []);

  const formatNumber = (num: number) =>
    num.toLocaleString("es-CO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Encabezado y botón actualizar */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">
            Pagos Clientes
          </h1>
          <button
            onClick={fetchPagos}
            disabled={isLoading}
            className={`flex items-center px-4 py-2 rounded-md font-medium transition-colors ${
              isLoading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <FiRefreshCw className="mr-2" />
            {isLoading ? "Cargando..." : "Actualizar"}
          </button>
        </div>
        {/* Mensaje de estado */}
        {statusMessage.message && (
          <div
            className={`flex items-center mb-4 ${
              statusMessage.type === "success"
                ? "text-green-600"
                : statusMessage.type === "error"
                ? "text-red-600"
                : "text-blue-600"
            }`}
          >
            {statusMessage.type === "success" && (
              <FiCheckCircle className="mr-2" />
            )}
            {statusMessage.type === "error" && (
              <FiAlertCircle className="mr-2" />
            )}
            <p>{statusMessage.message}</p>
          </div>
        )}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Tipo de Voucher
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Diario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Monto
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Monto Voucher
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">
                  Moneda
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200">
              {pagos.map((pago) => (
                <tr key={pago.id}>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 break-words">
                    {pago.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {pago.voucher_type}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {pago.journal}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {pago.partner}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 text-right">
                    ${formatNumber(pago.amount)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 text-right">
                    ${formatNumber(pago.amount_voucher)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {pago.date}
                  </td>
                  <td className="px-6 py-4 text-sm text-center">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        pago.state === "posted"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {pago.state === "posted" ? "Pagado" : "Pendiente"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {pago.currency}
                  </td>
                </tr>
              ))}
              {pagos.length > 0 && (
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300">
                    Total
                  </td>
                  <td colSpan={2}></td>
                  <td colSpan={1}></td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 text-right">
                    {/* Sumar totales si se requiere */}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 text-right">
                    {/* Sumar totales si se requiere */}
                  </td>
                  <td colSpan={3}></td>
                </tr>
              )}
              {pagos.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={9} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-300">
                    No hay pagos de clientes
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