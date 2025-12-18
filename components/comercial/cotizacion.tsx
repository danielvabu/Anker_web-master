"use client";

import React, { useState, useEffect } from "react";
import {
    FiFilter, FiMail, FiPhone, FiCalendar, FiCheckCircle, FiClock,
    FiMapPin, FiPackage, FiArchive, FiInfo, FiList, FiBriefcase, FiFileText,
    FiTruck, FiDollarSign, FiMaximize, FiAlertCircle, FiXCircle, FiRefreshCw,
    FiBox
} from "react-icons/fi";

// Country mapping for displaying full country names
const countries = [
    { code: 'CO', name: { en: 'Colombia', es: 'Colombia' } },
    { code: 'PA', name: { en: 'Panama', es: 'Panamá' } },
    { code: 'MX', name: { en: 'Mexico', es: 'México' } },
    { code: 'CR', name: { en: 'Costa Rica', es: 'Costa Rica' } },
    { code: 'GT', name: { en: 'Guatemala', es: 'Guatemala' } },
    { code: 'US', name: { en: 'United States', es: 'Estados Unidos' } },
    { code: 'EC', name: { en: 'Ecuador', es: 'Ecuador' } },
    { code: 'PE', name: { en: 'Peru', es: 'Perú' } },
    { code: 'CL', name: { en: 'Chile', es: 'Chile' } },
    { code: 'AR', name: { en: 'Argentina', es: 'Argentina' } },
    { code: 'BR', name: { en: 'Brazil', es: 'Brasil' } },
    { code: 'VE', name: { en: 'Venezuela', es: 'Venezuela' } },
    { code: 'UY', name: { en: 'Uruguay', es: 'Uruguay' } },
    { code: 'PY', name: { en: 'Paraguay', es: 'Paraguay' } },
    { code: 'BO', name: { en: 'Bolivia', es: 'Bolivia' } },
    { code: 'SV', name: { en: 'El Salvador', es: 'El Salvador' } },
    { code: 'HN', name: { en: 'Honduras', es: 'Honduras' } },
    { code: 'NI', name: { en: 'Nicaragua', es: 'Nicaragua' } },
    { code: 'DO', name: { en: 'Dominican Republic', es: 'República Dominicana' } },
    { code: 'CU', name: { en: 'Cuba', es: 'Cuba' } },
    { code: 'PR', name: { en: 'Puerto Rico', es: 'Puerto Rico' } },
    { code: 'ES', name: { en: 'Spain', es: 'España' } },
    { code: 'FR', name: { en: 'France', es: 'Francia' } },
    { code: 'DE', name: { en: 'Germany', es: 'Alemania' } },
    { code: 'IT', name: { en: 'Italy', es: 'Italia' } },
    { code: 'GB', name: { en: 'United Kingdom', es: 'Reino Unido' } },
    { code: 'NL', name: { en: 'Netherlands', es: 'Países Bajos' } },
    { code: 'CA', name: { en: 'Canada', es: 'Canadá' } },
    { code: 'CN', name: { en: 'China', es: 'China' } },
    { code: 'JP', name: { en: 'Japan', es: 'Japón' } },
    { code: 'KR', name: { en: 'South Korea', es: 'Corea del Sur' } },
    { code: 'IN', name: { en: 'India', es: 'India' } },
    { code: 'RU', name: { en: 'Russia', es: 'Rusia' } },
    { code: 'AU', name: { en: 'Australia', es: 'Australia' } },
    { code: 'NZ', name: { en: 'New Zealand', es: 'Nueva Zelanda' } },
    { code: 'ZA', name: { en: 'South Africa', es: 'Sudáfrica' } },
    { code: 'EG', name: { en: 'Egypt', es: 'Egipto' } },
    { code: 'MA', name: { en: 'Morocco', es: 'Marruecos' } },
    { code: 'NG', name: { en: 'Nigeria', es: 'Nigeria' } },
    { code: 'KE', name: { en: 'Kenya', es: 'Kenia' } },
    { code: 'OTHER', name: { en: 'Other (specify)', es: 'Otro (especificar)' } }
];

// Interfaz Quote (sin cambios)
interface Quote {
    id: string;
    company_name: string;
    client_type: "freightAgent" | "endCustomer";
    email: string;
    phone: string;
    country: string;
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
    integral_services?: string[] | string;
    created_at: string;
    status: "pending" | "rejected" | "quoted" | "revised";
}

// --- Componente Helper para Badges de Estado ---
const StatusBadge: React.FC<{ status: Quote["status"] }> = React.memo(({ status }) => {
    const baseStyle = "inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold leading-tight whitespace-nowrap";
    switch (status) {
        case "pending":
            return (
                <span className={`${baseStyle} bg-yellow-100 text-yellow-800 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-900/50 dark:text-yellow-300 dark:ring-yellow-500/30`}>
                    <FiAlertCircle className="mr-1 h-3.5 w-3.5" /> Nuevo
                </span>
            );
        case "revised":
            return (
                <span className={`${baseStyle} bg-blue-100 text-blue-800 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-900/50 dark:text-blue-300 dark:ring-blue-500/30`}>
                    <FiClock className="mr-1 h-3.5 w-3.5" /> Pendiente
                </span>
            );
        case "quoted":
            return (
                <span className={`${baseStyle} bg-green-100 text-green-800 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/50 dark:text-green-300 dark:ring-green-500/30`}>
                    <FiCheckCircle className="mr-1 h-3.5 w-3.5" /> Cerrado
                </span>
            );
        case "rejected":
            return (
                <span className={`${baseStyle} bg-red-100 text-red-800 ring-1 ring-inset ring-red-600/20 dark:bg-red-900/50 dark:text-red-300 dark:ring-red-500/30`}>
                    <FiXCircle className="mr-1 h-3.5 w-3.5" /> rechazado
                </span>
            );
        default:
            return null;
    }
});
StatusBadge.displayName = 'StatusBadge';

// --- Componente Helper para mostrar Detalles con Icono ---
const DetailItem: React.FC<{ icon: React.ElementType; label: string; value?: string | number | null; children?: React.ReactNode; className?: string }> = React.memo(({ icon: Icon, label, value, children, className = '' }) => {
    const content = value ?? children;
    if (content === null || content === undefined || content === '') return null;

    return (
        // Texto principal y color de icono ajustados para modo oscuro
        <div className={`flex items-start text-sm text-gray-700 dark:text-gray-300 ${className}`}>
            <div className="flex-1 min-w-0">
                <div className="flex items-center">
                    {/* Color de icono ajustado */}
                    {React.createElement(Icon, { className: "mr-1.5 h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" })}
                    {/* Color de etiqueta ajustado */}
                    <span className="font-medium text-gray-600 dark:text-gray-400">{label}:</span>
                </div>
                {/* El contenido hereda el color del div padre (dark:text-gray-300) */}
                <span className="break-words ml-[calc(1rem_+_0.375rem)] block"> {/* Añadido ml y block para mejor alineación */}
                    {content}
                </span>
            </div>
        </div>
    );
});
DetailItem.displayName = 'DetailItem';


// --- Componente Principal ---
const QuotesVisualizer: React.FC = () => {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<string>("todos");
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    // --- Funciones de Fetch y Update (sin cambios) ---
    const fetchQuotes = async (showLoading = true) => {
        if (showLoading) setLoading(true);
        setError(null);
        try {
            const response = await fetch("/api/quotes", { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (!result.success) {
                throw new Error(result.error || "Error al obtener las cotizaciones desde la API.");
            }
            setQuotes(result.data);
        } catch (error: unknown) {
            const errorMessage =
                error instanceof Error ? error.message : "Ocurrió un error inesperado al cargar las cotizaciones.";
            console.error("Error fetching quotes:", errorMessage);
            setError(errorMessage);
            setQuotes([]);
        } finally {
            if (showLoading) setLoading(false);
        }
    };

    const updateStatusQuote = async (id: string, status: "rejected" | "quoted" | "revised") => {
        setUpdatingId(id);
        try {
            const response = await fetch(`/api/quotes?id=${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (!result.success) {
                throw new Error(result.error || "Error al actualizar el estado desde la API.");
            }
           fetchQuotes(true); // Recargar para ver el cambio
        } catch (error: unknown) {
            const errorMessage =
                error instanceof Error ? error.message : "Ocurrió un error inesperado al actualizar la cotización.";
            console.error("Error updating quote status:", errorMessage);
            setError(`Error al actualizar la cotización ${id}: ${errorMessage}`);
            fetchQuotes(false);
        } finally {
            setUpdatingId(null);
        }
    };

    useEffect(() => {
        fetchQuotes();
    }, []);

    // --- Funciones de Utilidad (sin cambios lógicos, sólo DetailItem actualizado) ---
     const filteredQuotes = React.useMemo(() =>
        filter === "todos"
            ? quotes
            : quotes.filter((quote) => quote.status === filter),
        [quotes, filter]
    );

    const formatDate = (dateString: string): string => {
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return "Fecha inválida";
            return date.toLocaleString("es-CO", {
                year: "numeric", month: "short", day: "numeric",
                hour: "numeric", minute: "2-digit", hour12: true,
            });
        } catch (e) {
            console.error("Error formatting date:", dateString, e);
            return "Fecha inválida";
        }
    };

    const getOperationText = (operation: Quote["operation_type"]) => {
        const map = { import: "Importación", export: "Exportación", both: "Ambas" };
        return map[operation] || operation;
    };

    const getClientTypeText = (clientType: Quote["client_type"]) => {
        return clientType === "freightAgent" ? "Agente de Carga" : "Cliente Final";
    };

    const getCountryName = (countryCode: string): string => {
        if (!countryCode) return countryCode;
        
        // Find the country in the mapping
        const country = countries.find(c => c.code === countryCode);
        
        // If found, return the Spanish name, otherwise return the original value
        return country ? country.name.es : countryCode;
    };

    const parseIntegralServices = (servicesData: string | string[] | undefined): string[] => {
        if (!servicesData) return [];
        if (Array.isArray(servicesData)) return servicesData.filter(s => typeof s === 'string');
        if (typeof servicesData === 'string') {
            try {
                const parsed = JSON.parse(servicesData);
                if (Array.isArray(parsed)) {
                    return parsed.filter(s => typeof s === 'string');
                }
                return [servicesData];
            } catch {
                console.warn("integral_services no es un JSON array válido, tratándolo como string:", servicesData);
                return [servicesData];
            }
        }
        return [];
    };

    // --- Renderizado ---
    return (
        // Fondo principal ajustado para modo oscuro
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-slate-800 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
                <div className="mb-8">
                    {/* Texto de encabezado ajustado */}
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
                        Cotizaciones Recibidas
                    </h1>
                     {/* Texto de párrafo ajustado */}
                    <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                        Visualiza y gestiona las solicitudes de cotización.
                    </p>
                </div>

                {/* --- Sección de Filtros --- */}
                 {/* Fondo, borde y texto ajustados */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-8 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
                    <div className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                         {/* Texto del label del filtro ajustado */}
                        <div className="flex items-center text-gray-700 dark:text-gray-300 font-medium flex-shrink-0">
                            {/* El color del icono ya es específico, puede mantenerse o ajustarse si se prefiere */}
                            <FiFilter className="text-blue-600 mr-2 h-5 w-5" />
                            Filtrar por estado:
                        </div>
                        <div className="flex flex-wrap gap-2">
                             {/* Botones de filtro */}
                             {(["todos", "pending", "revised", "quoted", "rejected"] as const).map((statusOption) => {
                                const isActive = filter === statusOption;
                                // Estilos base e inactivos con dark mode
                                const baseButton = "px-3 py-1.5 rounded-md text-sm font-medium flex items-center transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800"; // Añadido dark:ring-offset
                                const inactiveStyle = "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600";
                                let Icon = FiList;
                                let label = "Todos";
                                let activeStyle = ""; // Se define en el switch
                                let ringColor = "";

                                switch(statusOption) {
                                     case "todos":
                                        // Icon = FiList; // Ya es default
                                        // label = "Todos"; // Ya es default
                                        activeStyle = "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500";
                                        ringColor = "focus:ring-blue-500";
                                        break;
                                    case "pending":
                                        Icon = FiAlertCircle;
                                        label = "Nuevos";
                                        // Estilos activos con dark mode
                                        activeStyle = "bg-yellow-500 text-white hover:bg-yellow-600 dark:bg-yellow-600 dark:hover:bg-yellow-500";
                                        ringColor = "focus:ring-yellow-500";
                                        break;
                                    case "revised":
                                        Icon = FiClock;
                                        label = "Pendientes";
                                        activeStyle = "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500";
                                        ringColor = "focus:ring-blue-500";
                                        break;
                                    case "quoted":
                                        Icon = FiCheckCircle;
                                        label = "Cerrados";
                                        activeStyle = "bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500";
                                        ringColor = "focus:ring-green-500";
                                        break;
                                    case "rejected":
                                        Icon = FiXCircle;
                                        label = "rechazados";
                                        activeStyle = "bg-red-500 text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500";
                                        ringColor = "focus:ring-red-500";
                                        break;
                                }

                                return (
                                    <button
                                        key={statusOption}
                                        onClick={() => setFilter(statusOption)}
                                        className={`${baseButton} ${isActive ? activeStyle : inactiveStyle} ${ringColor}`}
                                    >
                                         {/* Color de icono inactivo ajustado */}
                                        <Icon className={`mr-1.5 h-4 w-4 ${isActive ? '' : 'text-gray-500 dark:text-gray-400'}`} />
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                 {/* --- Mensaje de Error Global --- */}
                 {error && (
                    // Fondo, borde y texto ajustados
                    <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md dark:bg-red-900/50 dark:border-red-700 dark:text-red-300 flex items-center justify-between">
                       <div className="flex items-center">
                           <FiXCircle className="h-5 w-5 mr-3" aria-hidden="true" />
                            <span>{error}</span>
                        </div>
                        {/* Botón Reintentar ajustado */}
                        <button onClick={() => fetchQuotes()} className="ml-4 text-sm font-medium text-red-800 hover:text-red-600 dark:text-red-300 dark:hover:text-red-200 flex items-center">
                            <FiRefreshCw className="h-4 w-4 mr-1" /> Reintentar
                        </button>
                    </div>
                 )}

                 {/* --- Contenedor de Cotizaciones --- */}
                {loading ? (
                     <div className="flex justify-center items-center py-20 text-center">
                          {/* Color del spinner ajustado */}
                         <svg className="animate-spin h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                         {/* Texto de carga ajustado */}
                        <span className="text-gray-600 dark:text-gray-400 text-lg font-medium">Cargando cotizaciones...</span>
                    </div>
                ) : !error && filteredQuotes.length === 0 ? (
                     // Estado vacío ajustado
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                         {/* Icono ajustado */}
                        <FiInfo className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                         {/* Título ajustado */}
                        <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-gray-100">No hay cotizaciones</h3>
                         {/* Párrafo ajustado */}
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {filter === "todos"
                                ? "No se han recibido cotizaciones todavía."
                                : `No se encontraron cotizaciones con el estado "${filter === "rejected"? "rechazado" : filter === "quoted"? "cerrado":filter === "pending"? "nuevo": "pendiente"}".`}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {filteredQuotes.map((quote) => (
                            // --- Tarjeta de Cotización Individual ---
                             // Fondo y borde ajustados
                            <div
                                key={quote.id}
                                className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200 ${updatingId === quote.id ? 'opacity-75 animate-pulse' : ''}`}
                            >
                                {/* --- Cabecera de la Tarjeta --- */}
                                 {/* Colores de fondo y borde izquierdo ajustados */}
                                <div className={`px-4 py-3 sm:px-6 border-l-4 ${
                                    quote.status === "pending" ? "border-yellow-400 bg-yellow-50/80 dark:border-yellow-600 dark:bg-yellow-900/30" :
                                    quote.status === "revised" ? "border-blue-400 bg-blue-50/80 dark:border-blue-600 dark:bg-blue-900/30" :
                                    quote.status === "rejected" ? "border-red-400 bg-red-50/80 dark:border-red-600 dark:bg-red-900/30" :
                                    "border-green-400 bg-green-50/80 dark:border-green-600 dark:bg-green-900/30" // quoted
                                }`}>
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                                        {/* Info Principal */}
                                        <div className="flex-1 min-w-0">
                                             {/* Texto del nombre de compañía ajustado */}
                                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 leading-tight truncate" title={quote.company_name || "Sin nombre de compañía"}>
                                                {quote.company_name || <span className="italic text-gray-500 dark:text-gray-400">Compañía no especificada</span>}
                                            </h2>
                                             {/* Texto de fecha/icono ajustado */}
                                            <div className="mt-1 flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 gap-x-3 gap-y-1">
                                                <StatusBadge status={quote.status} /> {/* Ya tiene dark mode */}
                                                <span className="flex items-center whitespace-nowrap">
                                                    {/* El icono hereda color */}
                                                    <FiCalendar className="mr-1 h-4 w-4 flex-shrink-0" />
                                                    {formatDate(quote.created_at)}
                                                </span>
                                            </div>
                                        </div>
                                        {/* Botón de Acción */}
                                        <div className="flex-shrink-0 mt-2 sm:mt-0">
                                            {/* Botones de acción con dark mode (similar a filtros activos) */}
                                            {quote.status === "pending" && (
                                                <button
                                                    onClick={() => updateStatusQuote(quote.id, "revised")}
                                                    disabled={updatingId === quote.id}
                                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                >
                                                    <FiPhone className="-ml-0.5 mr-1.5 h-4 w-4" />
                                                    Marcar Pendiente
                                                </button>
                                            )}
                                            {quote.status === "revised" && (
                                                 <> {/* Fragmento para agrupar botones */}
                                                    <button
                                                        onClick={() => updateStatusQuote(quote.id, "quoted")}
                                                        disabled={updatingId === quote.id}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 dark:hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                    >
                                                        <FiCheckCircle className="-ml-0.5 mr-1.5 h-4 w-4" />
                                                        Marcar Cerrado
                                                    </button>
                                                    <button
                                                        onClick={() => updateStatusQuote(quote.id, "rejected")}
                                                        disabled={updatingId === quote.id}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 dark:hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ml-2"
                                                    >
                                                        <FiXCircle className="-ml-0.5 mr-1.5 h-4 w-4" />
                                                        Marcar rechazado
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* --- Cuerpo de la Tarjeta --- */}
                                <div className="px-4 py-5 sm:px-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">

                                        {/* Columna 1: Contacto y Cliente */}
                                        <div className="space-y-2.5">
                                            {/* Título de columna ajustado */}
                                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Contacto</h3>
                                             {/* DetailItem ya maneja dark mode */}
                                             <DetailItem icon={FiMail} label="Email" value={quote.email} />
                                             <DetailItem icon={FiPhone} label="Teléfono" value={quote.phone} />
                                             <DetailItem icon={FiMapPin} label="País" value={getCountryName(quote.country)} />
                                             <DetailItem icon={FiBriefcase} label="Cliente" value={getClientTypeText(quote.client_type)} />
                                        </div>

                                         {/* Columna 2: Detalles Operación */}
                                        <div className="space-y-2.5">
                                            {/* Título de columna ajustado */}
                                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Operación</h3>
                                            <DetailItem icon={FiTruck} label="Servicio/Op" value={quote.service || getOperationText(quote.operation_type)} />
                                            <DetailItem icon={FiFileText} label="Térm. Neg." value={quote.negotiation_term} />
                                            <DetailItem icon={FiMapPin} label="Ruta">
                                                 {/* Color del separador ajustado */}
                                                <span className="font-medium">{quote.origin || '?'}</span> <span className="text-gray-400 dark:text-gray-500 mx-1">→</span> <span className="font-medium">{quote.destination || '?'}</span>
                                            </DetailItem>
                                            <DetailItem icon={FiPackage} label="Producto" value={quote.product_type} />
                                             <DetailItem icon={FiDollarSign} label="Valor Merc." value={quote.merchandise_value} />
                                             <DetailItem icon={FiArchive} label="Detalle Carga" value={quote.cargo_description} />
                                        </div>

                                        {/* Columna 3: Especificaciones Carga */}
                                        <div className="space-y-2.5">
                                             {/* Título de columna ajustado */}
                                             <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Carga</h3>
                                            <DetailItem icon={FiArchive} label="Peso">
                                                {quote.total_weight} {quote.weight_unit}
                                            </DetailItem>
                                            <DetailItem icon={FiBox} label="Paquetes">
                                                {quote.package_count} ({quote.packaging_unit})
                                            </DetailItem>
                                             <DetailItem icon={FiMaximize} label="Volumen" value={quote.total_volume ? `${quote.total_volume} m³` : undefined} />
                                             {quote.length_measurement && quote.width_measurement && quote.height_measurement && (
                                                <DetailItem icon={FiMaximize} label="Dims. (cm)">
                                                    {`${quote.length_measurement}L x ${quote.width_measurement}W x ${quote.height_measurement}H`}
                                                </DetailItem>
                                            )}
                                        </div>
                                    </div>

                                    {/* Sección Adicional */}
                                    {(() => {
                                         const services = parseIntegralServices(quote.integral_services);
                                         const hasObservations = !!quote.observations;
                                         const hasServices = services.length > 0;

                                         if (!hasObservations && !hasServices) return null;

                                         return (
                                             // Borde superior ajustado
                                            <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                                                {/* DetailItem ya maneja dark mode */}
                                                {hasObservations && <DetailItem icon={FiInfo} label="Observaciones" value={quote.observations} />}
                                                {hasServices && (
                                                    <DetailItem icon={FiList} label="Servicios Int.">
                                                        <div className="inline-flex flex-wrap gap-1.5 mt-1">
                                                            {services.map((service, index) => (
                                                                 // Badges de servicios ajustados (similar a StatusBadge)
                                                                <span key={index} className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs font-medium ring-1 ring-inset ring-blue-600/20 dark:bg-blue-900/50 dark:text-blue-300 dark:ring-blue-500/30">
                                                                    {service}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </DetailItem>
                                                )}
                                            </div>
                                         );
                                    })()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default QuotesVisualizer;