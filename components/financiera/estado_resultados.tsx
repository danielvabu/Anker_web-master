"use client";

import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

interface ResultadoColumn {
  name: string;
}

interface ResultadoLine {
  id: string;
  level: number;
  name: string;
  columns?: ResultadoColumn[];
}

interface ResultadoReport {
  report: {
    company_name: string;
    name: string;
  };
  lines: ResultadoLine[];
}

interface ResultadoData {
  result: ResultadoReport;
}

export default function EstadoResultadosPageWrapper() {
  const [estadoResultados, setEstadoResultados] = useState<ResultadoData | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    message: string;
    type: "success" | "error" | "info" | null;
  }>({ message: "", type: null });

  const fetchEstadoResultados = async () => {
    try {
      setLoading(true);
      setStatusMessage({ message: "Cargando estado de resultados...", type: "info" });
      const res = await fetch("/api/odoo/estado_resultados", { method: "GET" });
      if (!res.ok) {
        throw new Error(`Error en la petición: ${res.statusText}`);
      }
      const data = (await res.json()) as ResultadoData;
      setEstadoResultados(data);
      setStatusMessage({ message: "Estado de resultados cargado exitosamente", type: "success" });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Error desconocido";
      setStatusMessage({ message: `Error: ${errorMsg}`, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEstadoResultados();
  }, []);

  // Sólo se muestran las líneas con estos nombres
  const allowedLabels = [
    "Ganancias netas",
    "Ingreso",
    "Ganancia bruta",
    "Ingresos de operación",
    "Costo de ingresos",
    "Otros ingresos",
    "Gastos",
    "Depreciación"
  ];

  const renderEstadoResultadosLines = () => {
    if (!estadoResultados?.result?.lines) return null;
    const filteredLines = estadoResultados.result.lines.filter(line =>
      allowedLabels.includes(line.name)
    );

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                2025
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold uppercase tracking-wider">
                Resultado
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredLines.map((line) => (
              <tr key={line.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap" style={{ paddingLeft: `${(line.level || 0) * 20 + 24}px` }}>
                  <span className="text-gray-800 dark:text-gray-300">{line.name}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">
                    {line.columns && line.columns[0] ? line.columns[0].name : ""}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 font-sans">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-300">Estado de resultados</h1>
          <button
            onClick={fetchEstadoResultados}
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
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8">
          {estadoResultados ? (
            renderEstadoResultadosLines()
          ) : (
            !loading && (
              <p className="text-center text-gray-600 dark:text-gray-300">
                No se encontró información de estado de resultados
              </p>
            )
          )}
        </div>
      </div>
    </main>
  );
}