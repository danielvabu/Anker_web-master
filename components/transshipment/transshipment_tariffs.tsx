"use client"
import React, {useEffect} from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Search, Filter, Download, Truck, Package, MapPin, Calendar, Anchor, Route as RouteIcon, FileText, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const montserrat = Montserrat({ subsets: ["latin"] })

// Updated interface to include new frequency types
interface ShippingRate {
  id: string
  country: string
  pod: string
  frequency: "DAILY" | "WEEKLY" | "FORTNIGHTLY" | "MONTHLY" | "STANDBY"
  route: string
  transitTime: string
  mode: "LTL" | "LCL"
  rate_0_10: number
  rate_plus_10: number
  minimum: number
  collect: "YES" | "NO"
  notes: string
}

// Renamed component for clarity
const RatesAndSailingDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPods, setSelectedPods] = useState<string[]>([])
  const [selectedModes, setSelectedModes] = useState<string[]>(["LTL", "LCL"])
  const [podSearchTerm, setPodSearchTerm] = useState("")
  // Pagination state
  const itemsPerPage = 20
  const [currentPage, setCurrentPage] = useState(1)
  const [shippingData, setShippingData] = useState<ShippingRate[]>([])

useEffect(() => {
  fetch('/api/trans-shipment')
    .then(res => res.json())
    .then(data => setShippingData(data))
    .catch(err => console.error(err));
}, []);

  const allPods = [...new Set(shippingData.map(item => item.pod))].sort()
  const allModes = [...new Set(shippingData.map(item => item.mode))]

  const filteredPods = allPods.filter(pod =>
    pod.toLowerCase().includes(podSearchTerm.toLowerCase())
  )

  const handlePodChange = (pod: string, checked: boolean) => {
    setSelectedPods(prev =>
      checked ? [...prev, pod] : prev.filter(p => p !== pod)
    )
  }

  const handleModeChange = (mode: string, checked: boolean) => {
    setSelectedModes(prev =>
      checked ? [...prev, mode] : prev.filter(m => m !== mode)
    )
  }

  const filteredData = shippingData.filter(item => {
    const matchesSearch =
      !searchTerm ||
      [item.country, item.pod, item.route].some(field =>
        field.toLowerCase().includes(searchTerm.toLowerCase())
      )

    const matchesPod =
      !selectedPods.length || selectedPods.includes(item.pod)

    const matchesMode =
      !selectedModes.length || selectedModes.includes(item.mode)

    return matchesSearch && matchesPod && matchesMode
  })
  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  
  const summaryCards = [
    { label: "Total Destinations", value: new Set(filteredData.map(i => i.pod)).size, icon: MapPin, color: "#1C89BB" },
    { label: "Direct Routes", value: filteredData.filter(i => i.route.toUpperCase().includes("DIRECT")).length, icon: RouteIcon, color: "#7FC9EC" },
    { label: "Daily Services", value: filteredData.filter(i => i.frequency === "DAILY").length, icon: Calendar, color: "#1a936f" },
    { label: "Weekly Services", value: filteredData.filter(i => i.frequency === "WEEKLY").length, icon: Calendar, color: "#fca311" },
  ]

  const getFrequencyBadgeVariant = (frequency: ShippingRate['frequency']) => {
    switch (frequency) {
      case 'DAILY': return 'default';
      case 'WEEKLY': return 'secondary';
      case 'FORTNIGHTLY': return 'outline';
      case 'MONTHLY': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1C89BB] rounded-lg flex items-center justify-center">
              <Anchor className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">RATES & SAILING SCHEDULE</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Anker Logistics & Cargo</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="dark:border-gray-600 dark:text-gray-200">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Filters */}
        <Card className="mb-8 dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
              <Filter className="w-5 h-5" /> Search Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* POD Filter */}
              <div>
                <h4 className="font-semibold text-[#0F4B66] dark:text-gray-100 mb-3">PORT OF DESTINATION (POD)</h4>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
                  <Input
                    placeholder="Search port..."
                    className="pl-10 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
                    value={podSearchTerm}
                    onChange={e => setPodSearchTerm(e.target.value)}
                  />
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {filteredPods.map(pod => (
                    <label key={pod} className="flex items-center gap-2 text-sm dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600"
                        checked={selectedPods.includes(pod)}
                        onChange={e => handlePodChange(pod, e.target.checked)}
                      />
                      <span>{pod}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Mode Filter */}
              <div>
                <h4 className="font-semibold text-[#0F4B66] dark:text-gray-100 mb-3">MODE</h4>
                <div className="space-y-3">
                  {allModes.map(mode => (
                    <label key={mode} className="flex items-center gap-2 text-sm dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600"
                        checked={selectedModes.includes(mode)}
                        onChange={e => handleModeChange(mode, e.target.checked)}
                      />
                      {mode === "LTL"
                        ? <Truck className="w-8 h-8 text-gray-500" />
                        : <Package className="w-8 h-8 text-gray-500" />
                      }
                      <span>{mode}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            {/* Search Bar */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
                <Input
                  placeholder="Search by country, port, or route..."
                  className="pl-10 bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {summaryCards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="dark:bg-gray-800 border-l-4" style={{ borderColor: card.color }}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{card.label}</p>
                      <p className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">{card.value}</p>
                    </div>
                    <card.icon className="w-8 h-8" style={{ color: card.color }} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <Card className="dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
              <FileText className="w-5 h-5" /> Rate and Sailing Details
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[1200px]">
              <thead>
                <tr className="border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                  {["Country", "Port (POD)", "Frequency", "Route", "T.T.", "Mode", "Rate 0-10 w/m", "+10 w/m", "Minimum", "Collect Freight", "Notes"].map((th, i) => (
                    <th key={i} className="text-left p-4 font-semibold text-[#0F4B66] dark:text-gray-200">{th}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedData.length > 0 ? paginatedData.map((item, idx) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <td className="p-4 font-medium dark:text-gray-200">{item.country}</td>
                    <td className="p-4 font-medium text-[#1C89BB] dark:text-blue-300">{item.pod}</td>
                    <td className="p-4"><Badge variant={getFrequencyBadgeVariant(item.frequency)}>{item.frequency}</Badge></td>
                    <td className="p-4 dark:text-gray-200">{item.route}</td>
                    <td className="p-4 dark:text-gray-200">{item.transitTime} Days</td>
                    <td className="p-4">
                      <Badge variant={item.mode === "LCL" ? "outline" : "default" } className="flex items-center gap-1.5">
                        {item.mode === "LTL" ? <Truck className="w-3 h-3" /> : <Package className="w-3 h-3" />}
                        {item.mode}
                      </Badge>
                    </td>
                    <td className="p-4 font-mono text-right dark:text-gray-200">${item.rate_0_10.toFixed(2)}</td>
                    <td className="p-4 font-mono text-right dark:text-gray-200">${item.rate_plus_10.toFixed(2)}</td>
                    <td className="p-4 font-mono text-right font-semibold dark:text-gray-200">${item.minimum.toFixed(2)}</td>
                    <td className="p-4 text-center">
                      {item.collect === "YES" 
                        ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        : <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                      }
                    </td>
                    <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{item.notes}</td>
                  </motion.tr>
                )) : (
                  <tr>
                    <td colSpan={11} className="text-center py-12 text-gray-500 dark:text-gray-400">
                      No results found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {/* Pagination Controls */}
            <div className="flex justify-center items-center mt-4 space-x-4">
              <button
                className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
                onClick={() => setCurrentPage(prev => prev - 1)}
                disabled={currentPage === 1}
              >
                Anterior
              </button>
              <span className="text-gray-700 dark:text-gray-300">
                Página {currentPage} de {totalPages}
              </span>
              <button
                className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
                onClick={() => setCurrentPage(prev => prev + 1)}
                disabled={currentPage === totalPages}
              >
                Siguiente
              </button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default RatesAndSailingDashboard
