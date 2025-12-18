"use client"

import { cn } from "@/lib/utils"
import { Ship, Anchor, Container, Calendar, TrendingUp, Navigation, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { client } from "@/sanity/lib/client"
import Link from "next/link"

interface MaritimeRoute {
  _id: string
  origin: string
  destination: string
  frequency: string
  carrier?: string
  status: "active" | "seasonal" | "high-demand" | "new"
  order?: number
  active: boolean
}

interface List01Props {
  title?: string
  className?: string
}

// Query para obtener las rutas marítimas desde Sanity
const maritimeRoutesQuery = `*[_type == "maritimeRoute" && active == true] | order(order asc, _createdAt asc) {
  _id,
  origin,
  destination,
  frequency,
  carrier,
  status,
  order,
  active
}`

// Datos de fallback en caso de error
const FALLBACK_ROUTES: MaritimeRoute[] = [
  {
    _id: "fallback-1",
    origin: "Shanghai, China",
    destination: "Los Angeles, USA",
    frequency: "Daily",
    carrier: "MSC, COSCO",
    status: "active",
    active: true,
  },
  {
    _id: "fallback-2",
    origin: "Rotterdam, Netherlands",
    destination: "Veracruz, Mexico",
    frequency: "Weekly",
    carrier: "Hapag-Lloyd",
    status: "high-demand",
    active: true,
  },
  {
    _id: "fallback-3",
    origin: "Singapore",
    destination: "Port of Altamira, Mexico",
    frequency: "Weekly",
    carrier: "Yang Ming",
    status: "new",
    active: true,
  },
]

export default function List01({ title = "Recommended Maritime Routes", className }: List01Props) {
  const [routes, setRoutes] = useState<MaritimeRoute[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        setIsLoading(true)
        const fetchedRoutes = await client.fetch(maritimeRoutesQuery)
        setRoutes(fetchedRoutes.length > 0 ? fetchedRoutes : FALLBACK_ROUTES)
        setError(null)
      } catch (err) {
        console.error('Error fetching maritime routes:', err)
        setError('Error al cargar las rutas')
        setRoutes(FALLBACK_ROUTES)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRoutes()
  }, [])

  if (isLoading) {
    return (
      <div
        className={cn(
          "w-full max-w-xl mx-auto",
          "bg-white dark:bg-zinc-900/70",
          "border border-zinc-100 dark:border-zinc-800",
          "rounded-xl shadow-sm backdrop-blur-xl",
          className,
        )}
      >
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{title}</h1>
        </div>
        <div className="p-6 text-center">
          <div className="w-8 h-8 border-4 border-t-blue-600 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">Cargando rutas...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "w-full max-w-xl mx-auto",
        "bg-white dark:bg-zinc-900/70",
        "border border-zinc-100 dark:border-zinc-800",
        "rounded-xl shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      {/* Title Section */}
      <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{title}</h1>
      </div>

      {/* Maritime Routes List */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Main Connections</h2>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {error ? "Error de conexión" : "Updated today"}
          </span>
        </div>

        {error && (
          <div className="mb-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
            <p className="text-xs text-yellow-800 dark:text-yellow-200">
              {error} - Mostrando datos de respaldo
            </p>
          </div>
        )}

        <div className="space-y-1">
          {routes.length === 0 ? (
            <div className="p-4 text-center text-zinc-500 dark:text-zinc-400">
              <Ship className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No hay rutas disponibles</p>
            </div>
          ) : (
            routes.map((route) => (
              <div
                key={route._id}
                className={cn(
                  "group flex items-center justify-between",
                  "p-2 rounded-lg",
                  "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  "transition-all duration-200",
                  "cursor-pointer",
                )}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn("p-1.5 rounded-lg", {
                      "bg-blue-100 dark:bg-blue-900/30": route.status === "active",
                      "bg-orange-100 dark:bg-orange-900/30": route.status === "seasonal",
                      "bg-red-100 dark:bg-red-900/30": route.status === "high-demand",
                      "bg-green-100 dark:bg-green-900/30": route.status === "new",
                    })}
                  >
                    {route.status === "active" && (
                      <Ship className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    )}
                    {route.status === "seasonal" && (
                      <Calendar className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                    )}
                    {route.status === "high-demand" && (
                      <TrendingUp className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    )}
                    {route.status === "new" && (
                      <Navigation className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {route.origin} → {route.destination}
                    </h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      {route.frequency} • {route.carrier || 'No especificado'}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={cn(
                      "text-xs font-bold px-2 py-1 rounded",
                      {
                        "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20": route.status === "active",
                        "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20": route.status === "seasonal",
                        "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20": route.status === "high-demand",
                        "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20": route.status === "new",
                      }
                    )}
                  >
                    {route.status === "active" && "Active"}
                    {route.status === "seasonal" && "Seasonal"}
                    {route.status === "high-demand" && "High Demand"}
                    {route.status === "new" && "New"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer with action buttons */}
      <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-4 gap-2">
          <Link
            href="/dashboard/load_plan"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <Container className="w-3.5 h-3.5" />
            <span>Load Plan</span>
          </Link>
          <Link
            href="/dashboard/seguimiento/livetrack"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <Ship className="w-3.5 h-3.5" />
            <span>Track</span>
          </Link>
          <button
            type="button"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <Anchor className="w-3.5 h-3.5" />
            <span>TransShipment</span>
          </button>
          <button
            type="button"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </div>
  )
}