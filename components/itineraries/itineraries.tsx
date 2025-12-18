"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Search, Route, Ship } from "lucide-react" // Iconos actualizados
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const montserrat = Montserrat({ subsets: ["latin"] })

// La interfaz no cambia
export interface itineraryItem {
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

// El componente con el nuevo diseño
export default function ItinerariesDashboard() {
  const [itineraries, setItineraries] = useState<itineraryItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedOrigin, setSelectedOrigin] = useState<string>("")
  const [selectedDestination, setSelectedDestination] = useState<string>("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 30

  // La lógica de carga de datos no cambia
  useEffect(() => {
    const fetchItineraries = async () => {
      try {
        const response = await fetch("/api/itineraries")
        if (response.ok) {
          const data = await response.json()
          setItineraries(data)
        } else {
          console.error("Error fetching itineraries:", response.statusText)
        }
      } catch (error) {
        console.error("Error fetching itineraries:", error)
      }
    }
    fetchItineraries()
  }, [])

  const puertosOrigen = [
    "Belgium",
    "Brazil",
    "China Mainland",
    "Colombia",
    "Costa Rica",
    "Germany",
    "Guatemala",
    "Hong Kong",
    "India",
    "Italy",
    "Japan",
    "Mexico",
    "Netherlands",
    "Panama",
    "South Korea",
    "Spain",
    "Taiwan",
    "United States",
  ]

  const puertosDestino = [
    "Aruba",
    "Barbados",
    "Brazil",
    "Chile",
    "Colombia",
    "Costa Rica",
    "Ecuador",
    "United States",
    "Guatemala",
    "Guyana",
    "Honduras",
    "Jamaica",
    "Mexico",
    "Netherlands",
    "Nicaragua",
    "Panama",
    "Peru",
    "Puerto Rico",
    "Dominican Republic",
    "El Salvador",
    "Trinidad and Tobago",
  ]
  const uniquePuertosDestino = [...new Set(puertosDestino)];

  const filteredItineraries = itineraries.filter(item => {
    const searchTermMatch = searchTerm
      ? Object.values(item)
          .join(" ")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      : true
    
    const originMatch = selectedOrigin && selectedOrigin !== "all"
      ? item.pol?.trim().toLowerCase() === selectedOrigin.toLowerCase()
      : true

    const destinationMatch = selectedDestination && selectedDestination !== "all"
      ? item.pod?.trim().toLowerCase() === selectedDestination.toLowerCase()
      : true

    return searchTermMatch && originMatch && destinationMatch
  })

  const totalPages = Math.ceil(filteredItineraries.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItineraries = filteredItineraries.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  const handlePrevPage = () => setCurrentPage(prev => Math.max(1, prev - 1))
  const handleNextPage = () => setCurrentPage(prev => Math.min(totalPages, prev + 1))

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedOrigin, selectedDestination])

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
      {/* ===== ENCABEZADO MEJORADO ===== */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#1C89BB] rounded-lg flex items-center justify-center flex-shrink-0">
            <Ship className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
              SAILING SCHEDULE
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Real-time vessel itineraries and schedules
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* ===== PANEL DE BÚSQUEDA ===== */}
        <Card className="mb-8 dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
              <Search className="w-5 h-5" /> Search Itineraries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative max-w-md mb-4">
              <Input
                placeholder="Search by POL, POD, Vessel, Voyage..."
                className="pl-4 bg-white dark:bg-gray-700 dark:text-gray-100"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
              <Select value={selectedOrigin} onValueChange={setSelectedOrigin}>
                <SelectTrigger className="w-full bg-white dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600">
                  <SelectValue placeholder="Select your origin port" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-700 dark:text-gray-100">
                  <SelectItem value="all">All Origin Ports</SelectItem>
                  {puertosOrigen.map((port) => (
                    <SelectItem key={`origin-${port}`} value={port}>
                      {port}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                <SelectTrigger className="w-full bg-white dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600">
                  <SelectValue placeholder="Select your destination port" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-700 dark:text-gray-100">
                  <SelectItem value="all">All Destination Ports</SelectItem>
                  {uniquePuertosDestino.map((port) => (
                    <SelectItem key={`dest-${port}`} value={port}>
                      {port}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* ===== TABLA DE ITINERARIOS ===== */}
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
              <Route className="w-5 h-5" /> Itinerary List
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[1300px]">
              <thead>
                <tr className="border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                  {/* Columnas con el nuevo estilo de texto */}
                  {["POL", "POL City", "POD", "POD City", "CONNECTION", "Closing", "ETD", "ETA", "Carrier", "Vessel", "Voyage"].map(header => (
                     <th key={header} className="p-4 text-left text-sm font-semibold text-[#0F4B66] dark:text-gray-200">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedItineraries.length > 0 ? (
                  paginatedItineraries.map(item => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <td className="p-4 text-sm font-medium">{item.pol}</td>
                      <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{item.polCity}</td>
                      <td className="p-4 text-sm font-medium">{item.pod}</td>
                      <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{item.podCity}</td>
                      <td className="p-4 text-sm">{item.connection}</td>
                      <td className="p-4 text-sm">{item.closing}</td>
                      <td className="p-4 text-sm">{item.etd}</td>
                      <td className="p-4 text-sm">{item.eta}</td>
                      <td className="p-4 text-sm">{item.carrier}</td>
                      <td className="p-4 text-sm">{item.vessel}</td>
                      <td className="p-4 text-sm font-semibold text-[#1C89BB]">{item.voyage}</td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td className="p-8 text-center text-gray-500" colSpan={11}>
                      {itineraries.length > 0 ? "No results found for your search." : "Loading itineraries..."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* ===== CONTROLES DE PAGINACIÓN ===== */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md shadow-sm border dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              Previous
            </button>
            <span className="font-medium text-gray-800 dark:text-gray-200">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md shadow-sm border dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  )
}