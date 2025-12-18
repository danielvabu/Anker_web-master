"use client"

import { cn } from "@/lib/utils"
import {
  Calendar,
  type LucideIcon,
  ArrowRight,
  CheckCircle2,
  Timer,
  Ship,
  Package,
  Globe,
  TrendingUp,
  Users,
  Award,
} from "lucide-react"
import React, { useEffect, useState } from "react"
import { client } from "@/sanity/lib/client"

interface NewsEventItem {
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
  iconStyle: string
  date: string
  daysRemaining?: number
  category: "news" | "event" | "achievement" | "service"
  status: "upcoming" | "active" | "completed" | "published"
  priority?: "low" | "medium" | "high"
}

interface NewsEventListProps {
  items?: NewsEventItem[]
  className?: string
}

// Query para obtener news and events desde Sanity
const newsEventsQuery = `*[_type == "newsEvent" && active == true] | order(order asc, date asc) {
  _id,
  title,
  subtitle,
  date,
  category,
  status,
  priority,
  iconStyle,
  iconType,
  order,
  active
}`

// Interface for Sanity data structure
interface SanityNewsEvent {
  _id: string
  title: string
  subtitle: string
  date: string
  category: "news" | "event" | "achievement" | "service"
  status: "upcoming" | "active" | "completed" | "published"
  priority: "low" | "medium" | "high"
  iconStyle: string
  iconType: string
  order: number
  active: boolean
}

// Mapeo de iconos
const iconMap: { [key: string]: LucideIcon } = {
  Ship,
  Award,
  Users,
  Package,
  TrendingUp,
  Globe,
  Calendar,
}

const iconStyles = {
  ocean: "bg-blue-100 dark:bg-blue-800/50 text-blue-900 dark:text-blue-100",
  air: "bg-sky-100 dark:bg-sky-800/50 text-sky-900 dark:text-sky-100",
  ground: "bg-green-100 dark:bg-green-800/50 text-green-900 dark:text-green-100",
  logistics: "bg-orange-100 dark:bg-orange-800/50 text-orange-900 dark:text-orange-100",
  global: "bg-purple-100 dark:bg-purple-800/50 text-purple-900 dark:text-purple-100",
  business: "bg-emerald-100 dark:bg-emerald-800/50 text-emerald-900 dark:text-emerald-100",
}

const statusConfig = {
  upcoming: {
    icon: Calendar,
    class: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
  active: {
    icon: Timer,
    class: "text-green-600 dark:text-green-400",
    bg: "bg-green-100 dark:bg-green-900/30",
  },
  completed: {
    icon: CheckCircle2,
    class: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  published: {
    icon: Globe,
    class: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-100 dark:bg-purple-900/30",
  },
}

const statusTranslation: { [key in NewsEventItem["status"]]: string } = {
  upcoming: "Upcoming",
  active: "In Progress",
  completed: "Completed",
  published: "Published",
}

const categoryTranslation: { [key in NewsEventItem["category"]]: string } = {
  news: "News",
  event: "Event",
  achievement: "Achievement",
  service: "Service",
}

const priorityConfig = {
  low: "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400",
  medium: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
  high: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
}

// Datos de fallback
const FALLBACK_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: "1",
    title: "New Asia-Latin America Maritime Route",
    subtitle: "Launch of direct service from Shanghai with reduced transit times",
    icon: Ship,
    iconStyle: "ocean",
    date: "July 15, 2025",
    daysRemaining: 41,
    category: "service",
    status: "upcoming",
    priority: "high",
  },
  {
    id: "2",
    title: "ISO 14001 Certification",
    subtitle: "Recognition for sustainable environmental practices in logistics",
    icon: Award,
    iconStyle: "business",
    date: "June 28, 2025",
    category: "achievement",
    status: "published",
    priority: "medium",
  },
  {
    id: "3",
    title: "International Logistics Fair",
    subtitle: "Participation in EXPO CARGA 2025 - Booth B-42",
    icon: Users,
    iconStyle: "business",
    date: "August 10, 2025",
    daysRemaining: 67,
    category: "event",
    status: "upcoming",
    priority: "medium",
  },
]

// Función para calcular días restantes
const calculateDaysRemaining = (date: string): number | undefined => {
  const eventDate = new Date(date)
  const today = new Date()
  const diffTime = eventDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays > 0 ? diffDays : undefined
}

// Función para formatear fecha
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export default function NewsEventList({ className }: NewsEventListProps) {
  const [items, setItems] = useState<NewsEventItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNewsEvents = async () => {
      try {
        setIsLoading(true)
        const fetchedData = await client.fetch(newsEventsQuery)
        
        if (fetchedData && fetchedData.length > 0) {
          const transformedData: NewsEventItem[] = fetchedData.map((item: SanityNewsEvent) => ({
            id: item._id,
            title: item.title,
            subtitle: item.subtitle,
            icon: iconMap[item.iconType] || Package,
            iconStyle: item.iconStyle,
            date: formatDate(item.date),
            daysRemaining: calculateDaysRemaining(item.date),
            category: item.category,
            status: item.status,
            priority: item.priority,
          }))
          setItems(transformedData)
        } else {
          setItems(FALLBACK_NEWS_EVENTS)
        }
        setError(null)
      } catch (err) {
        console.error('Error fetching news and events:', err)
        setError('Error al cargar noticias y eventos')
        setItems(FALLBACK_NEWS_EVENTS)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNewsEvents()
  }, [])

  if (isLoading) {
    return (
      <div className={cn("w-full", className)}>
        <div className="flex gap-3 p-1">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-[300px] h-[200px] bg-zinc-100 dark:bg-zinc-800 rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={cn("w-full", className)}>
      {error && (
        <div className="mb-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
          <p className="text-xs text-yellow-800 dark:text-yellow-200">
            {error} - Mostrando datos de respaldo
          </p>
        </div>
      )}
      
      <div className="overflow-x-auto scrollbar-none">
        <div className="flex gap-3 min-w-full p-1">
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "flex flex-col",
                "w-[300px] shrink-0",
                "bg-white dark:bg-zinc-900/70",
                "rounded-xl",
                "border border-zinc-100 dark:border-zinc-800",
                "hover:border-zinc-200 dark:hover:border-zinc-700",
                "transition-all duration-200",
                "shadow-sm backdrop-blur-xl",
                "hover:shadow-md",
              )}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className={cn("p-2 rounded-lg", iconStyles[item.iconStyle as keyof typeof iconStyles])}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div
                      className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1.5",
                        statusConfig[item.status].bg,
                        statusConfig[item.status].class,
                      )}
                    >
                      {React.createElement(statusConfig[item.status].icon, { className: "w-3.5 h-3.5" })}
                      {statusTranslation[item.status]}
                    </div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 text-center">
                      {categoryTranslation[item.category]}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center text-xs text-zinc-600 dark:text-zinc-400">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>{item.date}</span>
                </div>

                {item.daysRemaining && (
                  <div className="flex items-center text-xs font-medium">
                    <Timer className="w-3.5 h-3.5 mr-1.5 text-zinc-600 dark:text-zinc-400" />
                    <span className={item.daysRemaining <= 7 ? "text-red-500 dark:text-red-400" : "text-zinc-900 dark:text-zinc-100"}>
                      {item.daysRemaining} days remaining
                    </span>
                  </div>
                )}

                {item.priority && (
                  <div className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full",
                        priorityConfig[item.priority as keyof typeof priorityConfig]
                      )}
                    >
                      {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)} Priority
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-auto border-t border-zinc-100 dark:border-zinc-800">
                <button
                  className={cn(
                    "w-full flex items-center justify-center gap-2",
                    "py-2.5 px-3",
                    "text-xs font-medium",
                    "text-zinc-600 dark:text-zinc-400",
                    "hover:text-zinc-900 dark:hover:text-zinc-100",
                    "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                    "transition-colors duration-200",
                    "rounded-b-xl",
                  )}
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}