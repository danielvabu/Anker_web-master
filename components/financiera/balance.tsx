"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

interface BalanceColumn {
  name: string;
  // Puedes agregar otros campos según tus necesidades
}

interface BalanceLine {
  id: string;
  level: number;
  name: string;
  columns?: BalanceColumn[];
}

interface BalanceReport {
  report: {
    company_name: string;
    name: string;
  };
  lines: BalanceLine[];
}

interface BalanceData {
  result: BalanceReport;
}

export default function BalancePageWrapper() {
  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });

  const fetchBalance = async () => {
    try {
      setLoading(true);
      setStatusMessage({ message: "Cargando balance...", type: "info" });
      const res = await fetch("/api/odoo/balance", { method: "GET" });
      if (!res.ok) {
        throw new Error(`Error en la petición: ${res.statusText}`);
      }
      const data = (await res.json()) as BalanceData;
      setBalanceData(data);
      setStatusMessage({ message: "Balance cargado exitosamente", type: "success" });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Error desconocido";
      setStatusMessage({ message: `Error: ${errorMsg}`, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  // Renderiza dinámicamente las líneas de balance usando la data tipada
  const renderBalanceLines = () => {
    if (!balanceData?.result?.lines) return null;
    const { lines, report } = balanceData.result;

    return (
      <div className="space-y-6">
        {/* Encabezado del reporte */}
        <div className="text-center border-b pb-2">
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            {report.company_name}
          </p>
          <h2 className="text-3xl font-extrabold text-blue-600">{report.name}</h2>
        </div>
        {/* Líneas de balance con sangría en función del nivel */}
        {lines.map((line: BalanceLine) => (
          <div
            key={line.id}
            style={{ marginLeft: `${(line.level || 0) * 20}px` }}
            className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-colors"
          >
            <span className="font-medium text-gray-800 dark:text-gray-300">{line.name}</span>
            {line.columns && line.columns[0] && (
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {line.columns[0].name}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Encabezado y botón actualizar */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-300">Balance General</h1>
          <button
            onClick={fetchBalance}
            disabled={loading}
            className={`flex items-center px-5 py-3 rounded-lg font-medium transition-colors shadow ${
              loading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <FiRefreshCw className="mr-2" />
            {loading ? "Cargando..." : "Actualizar"}
          </button>
        </div>
        {/* Mensaje de estado */}
        {statusMessage.message && (
          <div
            className={`flex items-center mb-6 px-4 py-3 rounded-lg ${
              statusMessage.type === "success"
                ? "bg-green-100 text-green-700"
                : statusMessage.type === "error"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {statusMessage.type === "success" && <FiCheckCircle className="mr-2" />}
            {statusMessage.type === "error" && <FiAlertCircle className="mr-2" />}
            <p className="text-lg">{statusMessage.message}</p>
          </div>
        )}
        {/* Contenedor de datos de balance */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
          {balanceData ? (
            renderBalanceLines()
          ) : (
            !loading && (
              <p className="text-center text-gray-600 dark:text-gray-300">
                No se encontró información de balance
              </p>
            )
          )}
        </div>
      </div>
    </main>
  );
}