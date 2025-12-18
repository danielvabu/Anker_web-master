"use client"

import { cn } from "@/lib/utils"
import {
  Ship,
  Plane,
  Truck,
  Calendar,
  MapPin,
  type LucideIcon,
  ArrowRight,
} from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"

interface Itinerary {
  id: number
  pol: string
  polCity: string
  pod: string
  podCity: string
  connection: string
  closing: string
  etd: string
  eta: string
  carrier: string
  vessel: string
  voyage: string
}

interface List02Props {
  className?: string
}

export default function List02({ className }: List02Props) {
  const [itineraries, setItineraries] = useState<Itinerary[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLatestItineraries()
  }, [])

  async function fetchLatestItineraries() {
    try {
      const response = await fetch("/api/itineraries")
      if (response.ok) {
        const allItineraries: Itinerary[] = await response.json()
        // Get the latest 7 itineraries sorted by ID descending
        const latest = allItineraries
          .sort((a, b) => b.id - a.id)
          .slice(0, 7)
        setItineraries(latest)
      } else {
        console.error("Error fetching itineraries")
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const getServiceIcon = (carrier: string): LucideIcon => {
    const carrierLower = carrier.toLowerCase()
    if (carrierLower.includes('ocean') || carrierLower.includes('sea') || carrierLower.includes('maritime')) {
      return Ship
    } else if (carrierLower.includes('air') || carrierLower.includes('cargo')) {
      return Plane
    } else {
      return Truck
    }
  }

  const getServiceColor = (carrier: string) => {
    const carrierLower = carrier.toLowerCase()
    if (carrierLower.includes('ocean') || carrierLower.includes('sea') || carrierLower.includes('maritime')) {
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
    } else if (carrierLower.includes('air') || carrierLower.includes('cargo')) {
      return "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400"
    } else {
      return "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString + 'T00:00:00')
      return date.toLocaleDateString('en-US', {
        day: '2-digit',
        month: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  if (loading) {
    return (
      <div
        className={cn(
          "w-full max-w-xl mx-auto",
          "bg-white dark:bg-zinc-900/70",
          "border border-zinc-100 dark:border-zinc-800",
          "rounded-xl shadow-sm backdrop-blur-xl",
          "p-4",
          className,
        )}
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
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
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Latest Itineraries
            <span className="text-xs font-normal text-zinc-600 dark:text-zinc-400 ml-1">
              ({itineraries.length} routes)
            </span>
          </h2>
          <span className="text-xs text-zinc-600 dark:text-zinc-400">Recent</span>
        </div>

        <div className="space-y-1">
          {itineraries.length > 0 ? (
            itineraries.map((itinerary) => {
              const ServiceIcon = getServiceIcon(itinerary.carrier)
              return (
                <div
                  key={itinerary.id}
                  className={cn(
                    "group flex items-center gap-3",
                    "p-2 rounded-lg",
                    "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                    "transition-all duration-200",
                  )}
                >
                  <div
                    className={cn(
                      "p-2 rounded-lg",
                      getServiceColor(itinerary.carrier)
                    )}
                  >
                    <ServiceIcon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 flex items-center justify-between min-w-0">
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {itinerary.polCity} → {itinerary.podCity}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>ETD: {formatDate(itinerary.etd)}</span>
                        </div>
                        <span>•</span>
                        <span className="truncate">{itinerary.vessel}</span>
                      </div>
                    </div>

                    <div className="text-right ml-2">
                      <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                        {itinerary.carrier}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                        {itinerary.voyage}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-6">
              <MapPin className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                No itineraries available
              </p>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
        <Link
          href="/dashboard/itineraries"
          className={cn(
            "w-full flex items-center justify-center gap-2",
            "py-2 px-3 rounded-lg",
            "text-xs font-medium",
            "bg-gradient-to-r from-zinc-900 to-zinc-800",
            "dark:from-zinc-50 dark:to-zinc-200",
            "text-zinc-50 dark:text-zinc-900",
            "hover:from-zinc-800 hover:to-zinc-700",
            "dark:hover:from-zinc-200 dark:hover:to-zinc-300",
            "shadow-sm hover:shadow",
            "transform transition-all duration-200",
            "hover:-translate-y-0.5",
            "active:translate-y-0",
            "focus:outline-none focus:ring-2",
            "focus:ring-zinc-500 dark:focus:ring-zinc-400",
            "focus:ring-offset-2 dark:focus:ring-offset-zinc-900",
          )}
        >
          <span>View all itineraries</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}