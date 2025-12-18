"use client"
import React, {useEffect} from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Search, Filter, Download, Truck, Package, MapPin, Clock, Weight, Box, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const montserrat = Montserrat({ subsets: ["latin"] })

interface LoadPlanItem {
  id: string
  status: "In Transit" | "Received" | "Loaded" | "Delivered" | "Awaiting Instructions" | "Unknown" | "Not Specified"
  type: "Maritime" | "Land" | "Air" | "Not Specified"
  reference: string
  description: string
  destination: string
  originPort: string 
  pieces: number
  weight: number
  volume: number
  departureDate: string
  arrivalDate: string
  container: string
}

const LoadPlanDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLocations, setSelectedLocations] = useState<string[]>(["No Especificado"])
  const [selectedOriginPorts, setSelectedOriginPorts] = useState<string[]>(["No Especificado"])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(["In Transit", "Received", "Loaded", "Delivered", "Awaiting Instructions"])
  const [arrivalStartDate, setArrivalStartDate] = useState("2025-05-01")
  const [arrivalEndDate, setArrivalEndDate] = useState("2025-06-30")
  const [locationSearchTerm, setLocationSearchTerm] = useState("")
  const [originPortSearchTerm, setOriginPortSearchTerm] = useState("")
  const [loadPlanData, setLoadPlanData] =  useState<LoadPlanItem[]>([])

  const [allLocations, setAllLocations] = useState<string[]>([])
  const [allOriginPorts, setAllOriginPorts] = useState<string[]>([])

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/loadPlans')
        const data = await response.json()
        setLoadPlanData(data.data)
        setAllLocations([...new Set((data.data as LoadPlanItem[]).map(item => item.destination))])
        setAllOriginPorts([...new Set((data.data as LoadPlanItem[]).map(item => item.originPort))])// Selecciona las primeras 5 ubicaciones por defecto
      } catch (error) {
        console.error('Error al cargar los planes de carga:', error)
      }
    }
    fetchData()
  }, [])

  const filteredLocations = allLocations.filter(loc =>
    loc.toLowerCase().includes(locationSearchTerm.toLowerCase())
  )

  // Nueva función para filtrar puertos de origen
  const filteredOriginPorts = allOriginPorts.filter(port =>
    port.toLowerCase().includes(originPortSearchTerm.toLowerCase())
  )

  const handleLocationChange = (location: string, checked: boolean) => {
    setSelectedLocations(prev =>
      checked ? [...prev, location] : prev.filter(l => l !== location)
    )
  }

  // Nueva función para manejar cambios en puerto de origen
  const handleOriginPortChange = (port: string, checked: boolean) => {
    setSelectedOriginPorts(prev =>
      checked ? [...prev, port] : prev.filter(p => p !== port)
    )
  }

  const handleStatusChange = (status: string, checked: boolean) => {
    setSelectedStatuses(prev =>
      checked ? [...prev, status] : prev.filter(s => s !== status)
    )
  }
   const filteredData = loadPlanData.filter(item => {
    const matchesSearch =
      !searchTerm ||
      [item.description, item.destination, item.reference, item.container, item.originPort]
        .some(field => field.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesLocation =
      !selectedLocations.length ||
      selectedLocations.some(loc => loc.toUpperCase() === item.destination.toUpperCase())

    const matchesOriginPort =
      !selectedOriginPorts.length ||
      selectedOriginPorts.some(port => port.toUpperCase() === item.originPort.toUpperCase())

    const matchesStatus =
      !selectedStatuses.length ||
      selectedStatuses.includes(item.status)

    const [month, day, year] = item.arrivalDate.split("/")
    const arrivalDate = new Date(`${year}-${month}-${day}`)
    const startDate = new Date(arrivalStartDate)
    const endDate = new Date(arrivalEndDate)
    const matchesDate = arrivalDate >= startDate && arrivalDate <= endDate

    return matchesSearch && matchesLocation && matchesOriginPort && matchesStatus && matchesDate
  })

  const totalPieces = filteredData.reduce((sum, i) => sum + i.pieces, 0)
  const totalWeight = filteredData.reduce((sum, i) => sum + i.weight, 0)
  const totalVolume = filteredData.reduce((sum, i) => sum + i.volume, 0)

  const volumeByDestination = filteredData.reduce<Record<string, number>>((acc, i) => {
    acc[i.destination] = (acc[i.destination] || 0) + i.volume
    return acc
  }, {})

  const sortedDestinations = Object.entries(volumeByDestination)
    .sort(([,a],[,b]) => b - a)
    .slice(0,5)
  const maxVolume = Math.max(...Object.values(volumeByDestination), 0)

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1C89BB] rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">LOAD PLAN</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Anker Logística & Carga</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="dark:border-gray-600 dark:text-gray-200">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Filters */}
        <Card className="mb-8 dark:bg-gray-800 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
              <Filter className="w-5 h-5" /> Filtros de Búsqueda
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Origin Port - Primera sección */}
              <div>
                <h4 className="font-semibold text-[#0F4B66] dark:text-gray-100 mb-3">PUERTO DE ORIGEN</h4>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
                  <Input
                    placeholder="Search"
                    className="pl-10 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
                    value={originPortSearchTerm}
                    onChange={e => setOriginPortSearchTerm(e.target.value)}
                  />
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {filteredOriginPorts.map(port => (
                    <label key={port} className="flex items-center gap-2 text-sm dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600"
                        checked={selectedOriginPorts.includes(port)}
                        onChange={e => handleOriginPortChange(port, e.target.checked)}
                      />
                      <span>{port}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location - Segunda sección */}
              <div>
                <h4 className="font-semibold text-[#0F4B66] dark:text-gray-100 mb-3">LUGAR DE ENTREGA</h4>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
                  <Input
                    placeholder="Search"
                    className="pl-10 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
                    value={locationSearchTerm}
                    onChange={e => setLocationSearchTerm(e.target.value)}
                  />
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {filteredLocations.map(loc => (
                    <label key={loc} className="flex items-center gap-2 text-sm dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600"
                        checked={selectedLocations.includes(loc)}
                        onChange={e => handleLocationChange(loc, e.target.checked)}
                      />
                      <span>{loc}</span>
                    </label>
                  ))}
                </div>
              </div>              {/* Status */}
              <div>
                <h4 className="font-semibold text-[#0F4B66] dark:text-gray-100 mb-3">ESTADO</h4>
                <div className="space-y-3">
                  {["In Transit","Received","Loaded","Delivered","Awaiting Instructions"].map(status => (
                    <label key={status} className="flex items-center gap-2 text-sm dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 dark:border-gray-600"
                        checked={selectedStatuses.includes(status)}
                        onChange={e => handleStatusChange(status, e.target.checked)}
                      />
                      <span>
                        {status === "In Transit"
                          ? "En Tránsito"
                          : status === "Received"
                          ? "Recibido"
                          : status === "Loaded"
                          ? "Cargado"
                          : status === "Delivered"
                          ? "Entregado"
                          : status === "Awaiting Instructions"
                          ? "Esperando Instrucciones"
                          : status === "Unknown"
                          ? "Desconocido"
                          : "No Especificado"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Arrival Date */}
              <div>
                <h4 className="font-semibold text-[#1C89BB] mb-2 dark:text-gray-100">FECHA DE ARRIBO</h4>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-600 dark:text-gray-400 font-medium">Desde</label>
                    <Input
                      type="date"
                      value={arrivalStartDate}
                      onChange={e => setArrivalStartDate(e.target.value)}
                      className="text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-600 dark:text-gray-400 font-medium">Hasta</label>
                    <Input
                      type="date"
                      value={arrivalEndDate}
                      onChange={e => setArrivalEndDate(e.target.value)}
                      className="text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Search Bar */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />                <Input
                  placeholder="Buscar por referencia, destino, descripción, contenedor o puerto de origen..."
                  className="pl-10 bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Piezas", value: totalPieces, icon: Package, color: "#1C89BB", border: "border-[#1C89BB]" },
            { label: "Peso Total (kg)", value: totalWeight.toFixed(2), icon: Weight, color: "#7FC9EC", border: "border-[#7FC9EC]" },
            { label: "Volumen (m³)", value: totalVolume.toFixed(2), icon: Box, color: "green", border: "border-green-500" },
            { label: "En Tránsito", value: filteredData.filter(i => i.status==="In Transit").length, icon: Truck, color: "orange", border: "border-orange-500" },
          ].map((card, i) => (
            <motion.div key={i} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay: i*0.1 }}>
              <Card className={`border-l-4 ${card.border} dark:bg-gray-800 dark:border-none`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{card.label}</p>
                      <p className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">{card.value}</p>
                    </div>
                    <card.icon className={`w-8 h-8`} style={{ color: card.color }} />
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
              <FileText className="w-5 h-5" /> Plan de Carga - Detalle de Envíos
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                  {["Estado","Tipo","Referencia","Descripción","Puerto de Origen","Lugar de Entrega","Piezas","Peso (kg)","Volumen (m³)","Fecha Partida","Fecha Arribo","Contenedor"].map((th,i)=>(
                    <th key={i} className="text-left p-4 font-semibold text-[#0F4B66] dark:text-gray-200">{th}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, idx) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity:0,x:-20 }}
                    animate={{ opacity:1,x:0 }}
                    transition={{ delay: idx*0.05 }}
                    className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  ><td className="p-4">
                      <Badge
                        variant="default"
                        className={
                          item.status==="In Transit"
                            ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
                            : item.status==="Received"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              : item.status==="Loaded"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                                : "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                        }
                      >
                        {item.status === "In Transit"
                          ? "En Tránsito"
                          : item.status === "Received"
                            ? "Recibido"
                            : item.status === "Loaded"
                              ? "Cargado"
                              : item.status === "Delivered"
                                ? "Entregado"
                                : "Esperando Instrucciones"}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant="outline"
                        className={
                          item.type==="Maritime"
                            ? "border-blue-500 text-blue-700 dark:border-blue-400 dark:text-blue-300"
                            : item.type==="Air"
                              ? "border-sky-500 text-sky-700 dark:border-sky-400 dark:text-sky-300"
                              : "border-green-500 text-green-700 dark:border-green-400 dark:text-green-300"
                        }
                      >
                        {item.type === "Maritime"
                          ? "Marítimo"
                          : item.type === "Land"
                            ? "Terrestre"
                            : item.type === "Air"
                              ? "Aéreo"
                              : "No Especificado"}
                      </Badge>
                    </td>
                    <td className="p-4 font-medium text-[#1C89BB] dark:text-blue-300">{item.reference}</td>
                    <td className="p-4 dark:text-gray-200">{item.description}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 dark:text-gray-200">
                        <MapPin className="w-4 h-4 text-[#7FC9EC]" />
                        <span>{item.originPort}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 dark:text-gray-200">
                        <MapPin className="w-4 h-4 text-[#1C89BB]" />
                        <span>{item.destination}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center font-medium dark:text-gray-200">{item.pieces}</td>
                    <td className="p-4 text-right font-medium dark:text-gray-200">{item.weight.toFixed(2)}</td>
                    <td className="p-4 text-right font-medium dark:text-gray-200">{item.volume.toFixed(2)}</td>
                    <td className="p-4 dark:text-gray-200">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <span>{item.departureDate}</span>
                      </div>
                    </td>
                    <td className="p-4 dark:text-gray-200">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <span>{item.arrivalDate}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-sm dark:text-gray-400">{item.container}</td>
                  </motion.tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#1C89BB]/10 dark:bg-[#1C89BB]/20 font-semibold">
                  <td colSpan={6} className="p-4 text-[#0F4B66] dark:text-gray-100">Total</td>
                  <td className="p-4 text-center text-[#0F4B66] dark:text-gray-100">{totalPieces}</td>
                  <td className="p-4 text-right text-[#0F4B66] dark:text-gray-100">{totalWeight.toFixed(2)}</td>
                  <td className="p-4 text-right text-[#0F4B66] dark:text-gray-100">{totalVolume.toFixed(2)}</td>
                  <td colSpan={3}></td>
                </tr>
              </tfoot>
            </table>
          </CardContent>
        </Card>

        {/* Volume Chart */}
        <div className="mt-8">
          <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#0F4B66] dark:text-gray-100">Volumen (m³) por Destino</CardTitle>
            </CardHeader>
            <CardContent>
              {sortedDestinations.length ? (
                <div className="space-y-4">
                  {sortedDestinations.map(([dest, vol], i) => (
                    <div key={dest} className="flex items-center justify-between dark:text-gray-200">
                      <span>{dest}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all duration-500 ${
                              i===0 ? "bg-[#1C89BB]" : i===1 ? "bg-[#7FC9EC]" : "bg-[#0F4B66]"
                            }`}
                            style={{ width: `${(vol/maxVolume)*100}%` }}
                          />
                        </div>
                        <span className="font-semibold text-[#0F4B66] dark:text-gray-100 min-w-[60px] text-right">{vol.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center py-8 text-gray-500 dark:text-gray-400">No hay datos para mostrar con los filtros actuales</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default LoadPlanDashboard
