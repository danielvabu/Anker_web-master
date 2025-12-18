"use client"

import { useEffect, useState } from "react"
import { Search, ChevronLeft, ChevronRight } from "lucide-react" // Import icons
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/whatsapp"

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

export default function ItinerariosPage() {
  const [search, setSearch] = useState("")
  const [origen, setOrigen] = useState("")
  const [destino, setDestino] = useState("")
  const [rutas, setRutas] = useState<itineraryItem[]>([])
  const [language, setLanguage] = useState<"en" | "es">("es")
  const [currentPage, setCurrentPage] = useState(1) // State for current page
  const itemsPerPage = 50 // Items per page

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const t = {
    title:
      language === "en"
        ? "Import and Export Itineraries"
        : "Itinerarios de Importación y Exportación",
    originPlaceholder:
      language === "en" ? "Select your origin port" : "Selecciona tu puerto de origen",
    destinationPlaceholder:
      language === "en" ? "Select your destination port" : "Selecciona tu puerto de destino",
    allPorts: language === "en" ? "All ports" : "Todos los puertos",
    searchPlaceholder: language === "en" ? "Search..." : "Buscar...",
    noRoutesFound:
      language === "en"
        ? "No routes found that match your search"
        : "No se encontraron rutas que coincidan con tu búsqueda",
    portOfLoading: language === "en" ? "PORT OF LOADING" : "PUERTO DE CARGA",
    pol: language === "en" ? "POL" : "POL",
    portOfDischarge: language === "en" ? "PORT OF DISCHARGE" : "PUERTO DE DESCARGA",
    pod: language === "en" ? "POD" : "POD",
    connection: language === "en" ? "CONNECTION" : "CONEXIÓN",
    closing: language === "en" ? "CLOSING" : "CIERRE",
    etd: language === "en" ? "ETD" : "ETD",
    eta: language === "en" ? "ETA" : "ETA",
    carrier: language === "en" ? "CARRIER" : "TRANSPORTISTA",
    vessel: language === "en" ? "VESSEL" : "BUQUE",
    voyage: language === "en" ? "VOYAGE" : "VIAJE",
    previousPage: language === "en" ? "Previous" : "Anterior",
    nextPage: language === "en" ? "Next" : "Siguiente",
    page: language === "en" ? "Page" : "Página",
    of: language === "en" ? "of" : "de",
  }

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
    "United States",
  ]

  const uniquePuertosDestino = [...new Set(puertosDestino)]

  useEffect(() => {
    getItinerary()
  }, [])

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, origen, destino]);

  async function getItinerary() {
    const response = await fetch("/api/itineraries")
    if (response.ok) {
      const records: itineraryItem[] = await response.json()
      setRutas(records)
    } else {
      console.error("Error fetching itineraries")
    }
  }

  const filteredRoutes = rutas.filter((ruta) => {
    const searchMatch = search
      ? Object.values(ruta).some((value) =>
          // Ensure value exists and can be converted to string before searching
          value != null && value.toString().toLowerCase().includes(search.toLowerCase())
        )
      : true

    // Trim whitespace and compare case-insensitively for origin
    const origenMatch =
      origen && origen !== "all"
        ? ruta.pol && typeof ruta.pol === 'string' && ruta.pol.trim().toLowerCase() === origen.toLowerCase()
        : true

    // Trim whitespace and compare case-insensitively for destination
    const destinoMatch =
      destino && destino !== "all"
        ? ruta.pod && typeof ruta.pod === 'string' && ruta.pod.trim().toLowerCase() === destino.toLowerCase()
        : true

    return searchMatch && origenMatch && destinoMatch
  })

  // Pagination Logic
  const totalPages = Math.ceil(filteredRoutes.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedRoutes = filteredRoutes.slice(startIndex, endIndex)

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  return (
    <main className="min-h-screen bg-white font-sans">
      <Header language={language} setLanguage={setLanguage} />
      <div
        className="relative h-[430px] w-full flex items-center justify-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/1098515/pexels-photo-1098515.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
          backgroundColor: "#001233",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight text-center">
            {t.title}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <Select value={origen} onValueChange={setOrigen}>
              <SelectTrigger className="w-full bg-white/90 backdrop-blur-sm border-0 h-12">
                <SelectValue placeholder={t.originPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allPorts}</SelectItem>
                {puertosOrigen.map((puerto) => (
                  <SelectItem key={puerto} value={puerto}>
                    {puerto}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={destino} onValueChange={setDestino}>
              <SelectTrigger className="w-full bg-white/90 backdrop-blur-sm border-0 h-12">
                <SelectValue placeholder={t.destinationPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allPorts}</SelectItem>
                {uniquePuertosDestino.map((puerto) => (
                  <SelectItem key={puerto} value={puerto}>
                    {puerto}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Search input moved below the selectors */}
          <div className="mt-6 flex justify-center">
            <div className="relative w-64">
              <Input
                type="text"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-full bg-white/90 shadow-sm focus:border-anker-blue-light focus:ring focus:ring-anker-blue-light/20 transition-all duration-300"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-anker-blue-light" />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-2 py-4">
        <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-100">
          <table className="w-full border-collapse bg-white">
            <thead>
              <tr className="bg-gradient-to-r from-anker-blue-dark to-anker-blue-light text-white">
                <th className="px-3 py-3 text-left font-medium text-sm">{t.portOfLoading}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.pol}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.portOfDischarge}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.pod}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.connection}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.closing}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.etd}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.eta}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.carrier}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.vessel}</th>
                <th className="px-3 py-3 text-left font-medium text-sm">{t.voyage}</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRoutes.length > 0 ? ( // Use paginatedRoutes here
                paginatedRoutes.map((ruta, index) => ( // Use paginatedRoutes here
                  <tr
                    key={ruta.id || index} // Use a unique key like id if available
                    className="border-b border-gray-100 hover:bg-sky-50 transition-colors"
                  >
                    <td className="px-3 py-2 text-sm">{ruta.pol}</td>
                    <td className="px-3 py-2 text-sm">{ruta.polCity}</td>
                    <td className="px-3 py-2 text-sm">{ruta.pod}</td>
                    <td className="px-3 py-2 text-sm">{ruta.podCity}</td>
                    <td className="px-3 py-2 text-sm">{ruta.connection}</td>
                    <td className="px-3 py-2 text-sm">
                      { new Date(ruta.closing + 'T00:00:00').toLocaleDateString(language, {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-3 py-2 text-sm">
                      {new Date(ruta.etd + 'T00:00:00').toLocaleDateString(language, {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-3 py-2 text-sm">
                      {new Date(ruta.eta + 'T00:00:00').toLocaleDateString(language, {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-3 py-2 text-sm">{ruta.carrier}</td>
                    <td className="px-3 py-2 text-sm">{ruta.vessel}</td>
                    <td className="px-3 py-2 text-sm font-medium text-blue-600">{ruta.voyage}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={11} className="p-3 text-center text-gray-500">
                    {t.noRoutesFound}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-6 flex justify-center items-center space-x-4">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              {t.previousPage}
            </button>
            <span className="text-sm text-gray-700">
              {t.page} {currentPage} {t.of} {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {t.nextPage}
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
        )}
      </div>
      <Footer language={language} />
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton language={language} />
    </main>
  )
}
