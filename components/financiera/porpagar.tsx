"use client"

import { useState, useEffect } from "react"
import { FiRefreshCw, FiAlertCircle, FiCheckCircle } from "react-icons/fi"

interface CuentaPorPagar {
    id: number
    cliente: string
    monto: number  // Monto vencido (total_overdue)
    montoTotal: number // Monto total (total_due)
    fechaVencimiento: string
    estado: "pendiente" | "pagada"
}

export default function PorPagarPage() {
    const [cuentas, setCuentas] = useState<CuentaPorPagar[]>([])
    const [statusMessage, setStatusMessage] = useState<{ message: string, type: "success" | "error" | "info" | null }>({ message: "", type: null })
    const [isLoading, setIsLoading] = useState(false)

    const fetchCuentas = async () => {
        try {
            setIsLoading(true)
            setStatusMessage({ message: "Cargando cuentas por Cobrar...", type: "info" })
    
            const response = await fetch("/api/odoo", { method: "GET" })
            if (!response.ok) {
                throw new Error(`Error en la petición: ${response.statusText}`)
            }
    
            type OdooItem = {
                id: number
                name?: string
                total_overdue?: number
                total_due?: number
                followup_line_id?: { display_name?: string }
            }
    
            type OdooResponse = 
                | { result: OdooItem[] }
                | { result: { records: OdooItem[] } }
    
            const data = await response.json() as OdooResponse
    
            let cuentasData: OdooItem[]
    
            if (Array.isArray(data.result)) {
                cuentasData = data.result
            } else if (data.result && Array.isArray((data.result as { records: OdooItem[] }).records)) {
                cuentasData = (data.result as { records: OdooItem[] }).records
            } else {
                throw new Error("Formato de datos inesperado")
            }
    
            const transformado: CuentaPorPagar[] = cuentasData.map((item: OdooItem) => ({
                id: item.id,
                cliente: item.name || "N/A",
                monto: Number(item.total_overdue) || 0,
                montoTotal: Number(item.total_due) || 0,
                fechaVencimiento: item.followup_line_id?.display_name || "N/A",
                estado: "pendiente"
            }))
    
            setCuentas(transformado)
            setStatusMessage({ message: "Cuentas cargadas exitosamente", type: "success" })
        } catch (error: unknown) {
            const errorMsg = error instanceof Error ? error.message : "Desconocido"
            setStatusMessage({
                message: `Error al cargar las cuentas: ${errorMsg}`,
                type: "error"
            })
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchCuentas()
    }, [])

    const totalMontoTotal = cuentas.reduce((sum, cuenta) => sum + cuenta.montoTotal, 0)
    const totalMonto = cuentas.reduce((sum, cuenta) => sum + cuenta.monto, 0)

    const formatNumber = (num: number) =>
        num.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 font-sans">
            <div className="max-w-5xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">Cuentas por Cobrar</h1>
                    <button 
                        onClick={fetchCuentas}
                        disabled={isLoading}
                        className={`flex items-center px-4 py-2 rounded-md font-medium transition-colors ${
                            isLoading 
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                    >
                        <FiRefreshCw className="mr-2" />
                        {isLoading ? "Cargando..." : "Actualizar"}
                    </button>
                </div>
                {statusMessage.message && (
                    <div className={`flex items-center mb-4 ${
                        statusMessage.type === 'success'
                            ? 'text-green-600'
                            : statusMessage.type === 'error'
                            ? 'text-red-600'
                            : 'text-blue-600'
                    }`}>
                        {statusMessage.type === 'success' && <FiCheckCircle className="mr-2" />}
                        {statusMessage.type === 'error' && <FiAlertCircle className="mr-2" />}
                        <p>{statusMessage.message}</p>
                    </div>
                )}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                    <table className="min-w-full dark:text-gray-300">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">Cliente</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">Monto Total</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">Monto Vencido</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider">Fecha Venc.</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-200 uppercase tracking-wider min-w-24">Estado</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200">
                            {cuentas.map((cuenta) => (
                                <tr key={cuenta.id}>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 break-words">{cuenta.cliente}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 text-right">${formatNumber(cuenta.montoTotal)}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 text-right">${formatNumber(cuenta.monto)}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{cuenta.fechaVencimiento}</td>
                                    <td className="px-6 py-4 text-sm text-center min-w-24">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            cuenta.estado === "pagada"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-yellow-100 text-yellow-800"
                                        }`}>
                                            {cuenta.estado === "pagada" ? "Pagada" : "Pendiente"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {cuentas.length > 0 && (
                                <tr className="bg-gray-100 dark:bg-gray-700">
                                    <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300">Total</td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 text-right">${formatNumber(totalMontoTotal)}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 text-right">${formatNumber(totalMonto)}</td>
                                    <td className="px-6 py-4"></td>
                                    <td className="px-6 py-4"></td>
                                </tr>
                            )}
                            {cuentas.length === 0 && !isLoading && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-300">
                                        No hay cuentas por Cobrar
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    )
}