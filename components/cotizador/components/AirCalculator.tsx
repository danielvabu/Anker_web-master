"use client"
import React, { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plane } from "lucide-react"
import { getAirOrigins, getAirDestinations, airRates } from "../data/airRates"

interface AirCalculatorProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
}

export const AirCalculator: React.FC<AirCalculatorProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  onOriginChange,
  onDestinationChange,
}) => {
  const translations = {
    en: {
      title: "Air Freight Calculator",
      originCountry: "Origin Country",
      destinationCountry: "Destination Country",
      origin: "Origin Airport",
      destination: "Destination Airport",
      selectOriginCountry: "Select origin country",
      selectDestinationCountry: "Select destination country",
      selectOrigin: "Select origin airport",
      selectDestination: "Select destination airport",
    },
    es: {
      title: "Calculadora Carga Aérea",
      originCountry: "País de Origen",
      destinationCountry: "País de Destino",
      origin: "Aeropuerto de Origen",
      destination: "Aeropuerto de Destino",
      selectOriginCountry: "Seleccionar país de origen",
      selectDestinationCountry: "Seleccionar país de destino",
      selectOrigin: "Seleccionar aeropuerto de origen",
      selectDestination: "Seleccionar aeropuerto de destino",
    }
  }

  const T = translations[language]

  // Local state for country filters
  const [originCountry, setOriginCountry] = useState<string>("")
  const [destinationCountry, setDestinationCountry] = useState<string>("")

  // Derive origin countries from rates (rate.country refers to origin country)
  const originCountries = useMemo(() => {
    return [...new Set(airRates.map(r => (r.country || '').toUpperCase()))]
      .filter(Boolean)
      .sort()
  }, [])

  // Infer destination countries (all Colombian airports -> COLOMBIA)
  const destinationCountries = useMemo(() => {
    // If later we add other destination countries extend mapping
    return ["COLOMBIA"]
  }, [])

  // All airports lists
  const allOrigins = useMemo(() => getAirOrigins(), [])
  const allDestinations = useMemo(() => getAirDestinations(), [])

  // Helpers to get country by airport
  const airportOriginCountryMap: Record<string, string> = useMemo(() => {
    const map: Record<string, string> = {}
    airRates.forEach(r => { map[r.origin] = (r.country || '').toUpperCase() })
    return map
  }, [])

  const airportDestinationCountryMap: Record<string, string> = useMemo(() => {
    const map: Record<string, string> = {}
    allDestinations.forEach(code => { map[code] = "COLOMBIA" })
    return map
  }, [allDestinations])

  // Filtered lists
  const origins = useMemo(() => {
    if (!originCountry) return allOrigins
    return allOrigins.filter(o => airportOriginCountryMap[o] === originCountry)
  }, [allOrigins, originCountry, airportOriginCountryMap])

  const destinations = useMemo(() => {
    if (!destinationCountry) return allDestinations
    return allDestinations.filter(d => airportDestinationCountryMap[d] === destinationCountry)
  }, [allDestinations, destinationCountry, airportDestinationCountryMap])

  // Reset selections when invalid after changing country
  useEffect(() => {
    if (selectedOrigin && !origins.includes(selectedOrigin)) {
      onOriginChange("")
    }
  }, [originCountry, origins, selectedOrigin, onOriginChange])

  useEffect(() => {
    if (selectedDestination && !destinations.includes(selectedDestination)) {
      onDestinationChange("")
    }
  }, [destinationCountry, destinations, selectedDestination, onDestinationChange])

  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Plane className="w-5 h-5 text-[#1C89BB]" />
          {T.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        {/* Country Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">{T.originCountry}</label>
            <Select value={originCountry} onValueChange={setOriginCountry}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectOriginCountry} />
              </SelectTrigger>
              <SelectContent>
                {originCountries.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">{T.destinationCountry}</label>
            <Select value={destinationCountry} onValueChange={setDestinationCountry}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectDestinationCountry} />
              </SelectTrigger>
              <SelectContent>
                {destinationCountries.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Origin and Destination Airport Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.origin} *
            </label>
            <Select value={selectedOrigin} onValueChange={onOriginChange}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectOrigin} />
              </SelectTrigger>
              <SelectContent>
                {origins.map((origin) => (
                  <SelectItem key={origin} value={origin}>
                    {origin}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.destination} *
            </label>
            <Select value={selectedDestination} onValueChange={onDestinationChange}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectDestination} />
              </SelectTrigger>
              <SelectContent>
                {destinations.map((destination) => (
                  <SelectItem key={destination} value={destination}>
                    {destination}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
