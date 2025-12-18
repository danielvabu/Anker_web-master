"use client"
import React, { useMemo } from "react"
import { Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getLCLOrigins, getLCLDestinations } from "./LCLCalculator"

interface LCLCalculatorSimpleProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
}

export const LCLCalculatorSimple: React.FC<LCLCalculatorSimpleProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  onOriginChange,
  onDestinationChange,
}) => {
  const translations = {
    en: {
      title: "LCL Calculator",
      origin: "Origin Port",
      destination: "Destination Port",
      selectOrigin: "Select origin port",
      selectDestination: "Select destination port",
    },
    es: {
      title: "Calculadora LCL",
      origin: "Puerto de Origen",
      destination: "Puerto de Destino", 
      selectOrigin: "Seleccionar puerto de origen",
      selectDestination: "Seleccionar puerto de destino",
    }
  }

  const T = translations[language]

  // Get unique origins and destinations
  const origins = useMemo(() => {
    return getLCLOrigins()
  }, [])

  const destinations = useMemo(() => {
    return getLCLDestinations()
  }, [])

  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Package className="w-5 h-5 text-[#1C89BB]" />
          {T.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        {/* Origin and Destination Selection */}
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
