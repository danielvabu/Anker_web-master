"use client"
import React, { useMemo } from "react"
import { Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface LCLRate {
  id: string
  code: string
  originCountry: string
  origin: string
  destinationCountry: string
  destination: string
  currency: string
  tarifaWM?: number // For single rate structure
  tarifaWM1to10?: number // For range-based structure (1-10 CBM)
  tarifaWM11to15?: number // For range-based structure (11-15 CBM)
  minima: number
  blFee: number
  transitTime: string
  frequency: string
  route: string
  validity: string
}

export interface RateCalculation {
  wmValue: number
  applicableRate: number
  freightCost: number
  baseCost: number
  insuranceCost: number
  finalCost: number
  isMinimumApplied: boolean
  rateRange?: string | null
}

export interface LCLPackage {
  id: string
  length: string
  width: string
  height: string
  weight: string
  dimensionUnit?: string
}

interface LCLCalculatorProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
}

// LCL rates data based on your Excel data
export const lclRates: LCLRate[] = [
  {
    id: "1",
    code: "ANKER",
    originCountry: "COLOMBIA",
    origin: "CARTAGENA",
    destinationCountry: "PANAMA",
    destination: "COLON",
    currency: "USD",
    tarifaWM: 35,
    minima: 35,
    blFee: 25,
    transitTime: "2",
    frequency: "SEMANAL",
    route: "DIRECTO",
    validity: "30/5/2025"
  },
  {
    id: "2",
    code: "0050/0010",
    originCountry: "COLOMBIA",
    origin: "CARTAGENA",
    destinationCountry: "MEXICO",
    destination: "VERACRUZ",
    currency: "USD",
    tarifaWM: 40,
    minima: 40,
    blFee: 25,
    transitTime: "5",
    frequency: "SEMANAL",
    route: "DIRECTO",
    validity: "30/5/2025"
  },
  {
    id: "3",
    code: "0050/0010",
    originCountry: "COLOMBIA",
    origin: "CARTAGENA",
    destinationCountry: "HOLANDA",
    destination: "ROTTERDAM",
    currency: "USD",
    tarifaWM: 65,
    minima: 65,
    blFee: 25,
    transitTime: "13-17",
    frequency: "SEMANAL",
    route: "DIRECTO",
    validity: "30/5/2025"
  },
  {
    id: "4",
    code: "0050/0010",
    originCountry: "COLOMBIA",
    origin: "CARTAGENA",
    destinationCountry: "BELGICA",
    destination: "ANTWERP",
    currency: "USD",
    tarifaWM: 65,
    minima: 65,
    blFee: 25,
    transitTime: "13-17",
    frequency: "SEMANAL",
    route: "DIRECTO",
    validity: "30/5/2025"
  },
  // Hong Kong export routes
  {
    id: "5",
    code: "HK001",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "PANAMA",
    destination: "COLON",
    currency: "USD",
    tarifaWM: 85,
    minima: 85,
    blFee: 50,
    transitTime: "18-22",
    frequency: "SEMANAL",
    route: "VIA BUSAN",
    validity: "31/8/2025"
  },
  {
    id: "6",
    code: "HK002",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "COSTA RICA",
    destination: "PUERTO CALDERA",
    currency: "USD",
    tarifaWM: 90,
    minima: 90,
    blFee: 50,
    transitTime: "20-24",
    frequency: "SEMANAL",
    route: "VIA BUSAN",
    validity: "31/8/2025"
  },
  {
    id: "7",
    code: "HK003",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "GUATEMALA",
    destination: "PUERTO QUETZAL",
    currency: "USD",
    tarifaWM: 95,
    minima: 95,
    blFee: 50,
    transitTime: "22-26",
    frequency: "SEMANAL",
    route: "VIA BUSAN",
    validity: "31/8/2025"
  },
  {
    id: "8",
    code: "HK004",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "MEXICO",
    destination: "VERACRUZ",
    currency: "USD",
    tarifaWM: 88,
    minima: 88,
    blFee: 50,
    transitTime: "19-23",
    frequency: "SEMANAL",
    route: "VIA BUSAN",
    validity: "31/8/2025"
  },
  {
    id: "9",
    code: "HK005",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "COLOMBIA",
    destination: "BUENAVENTURA",
    currency: "USD",
    tarifaWM: 92,
    minima: 92,
    blFee: 50,
    transitTime: "21-25",
    frequency: "SEMANAL",
    route: "VIA BUSAN",
    validity: "31/8/2025"
  }
]

// Exported utility functions
export const calculateTotalVolumeFromPackages = (packages: LCLPackage[]): number => {
  if (!packages || packages.length === 0) return 0
  
  return packages.reduce((total, pkg) => {
    const length = parseFloat(pkg.length) || 0
    const width = parseFloat(pkg.width) || 0
    const height = parseFloat(pkg.height) || 0
    
    // Convert from cm to meters, then calculate volume in m³
    const volumeM3 = (length / 100) * (width / 100) * (height / 100)
    return total + volumeM3
  }, 0)
}

export const calculateTotalWeightFromPackages = (packages: LCLPackage[]): number => {
  if (!packages || packages.length === 0) return 0
  
  return packages.reduce((total, pkg) => {
    const weight = parseFloat(pkg.weight) || 0
    return total + weight
  }, 0)
}

// Calculate chargeable weight/measure for LCL (W/M - Weight or Measurement)
// Returns the result in CBM (cubic meters)
export const calculateLCLChargeableWM = (actualWeight: number, volume: number): number => {
  const weightInCBM = actualWeight / 1000 // LCL conversion: 1000 kg = 1 CBM
  return Math.max(weightInCBM, volume) // Return the greater value in CBM
}

export const calculateWMRateForRate = (
  rate: LCLRate, 
  actualWeight: number,
  totalVolume: number, 
  insurance?: boolean, 
  insuranceValue?: string
): RateCalculation | null => {
  // Calculate chargeable W/M (Weight or Measurement)
  const chargeableWM = calculateLCLChargeableWM(actualWeight, totalVolume)
  
  // Calculate insurance cost
  const insuranceCost = insurance && insuranceValue ? parseFloat(insuranceValue) * 0.0035 : 0
  
  // Check if this rate uses range-based pricing or single rate
  if (rate.tarifaWM1to10 !== undefined && rate.tarifaWM11to15 !== undefined) {
    // Range-based pricing (1-10 CBM and 11-15 CBM)
    // Note: For range-based pricing, we still use volume (CBM) for rate determination
    // but the chargeable amount is based on W/M
    let applicableRate: number
    
    if (totalVolume <= 10) {
      // Use 1-10 CBM rate
      applicableRate = rate.tarifaWM1to10
    } else if (totalVolume <= 15) {
      // Use 11-15 CBM rate
      applicableRate = rate.tarifaWM11to15
    } else {
      // Volume exceeds 15 CBM - rate not applicable
      return null
    }
    
    // Calculate freight cost with chargeable W/M and applicable rate
    const freightCost = chargeableWM * applicableRate
    const baseCost = Math.max(freightCost, rate.minima) + rate.blFee
    const finalCost = baseCost + insuranceCost
    
    return {
      wmValue: chargeableWM,
      freightCost,
      finalCost,
      baseCost,
      insuranceCost,
      isMinimumApplied: Math.max(freightCost, rate.minima) === rate.minima,
      applicableRate,
      rateRange: totalVolume <= 10 ? "1-10 CBM" : "11-15 CBM"
    }
  } else if (rate.tarifaWM !== undefined) {
    // Single rate structure - use chargeable W/M
    const wmValue = chargeableWM
    const freightCost = wmValue * rate.tarifaWM
    const baseCost = Math.max(freightCost, rate.minima) + rate.blFee
    const finalCost = baseCost + insuranceCost
    
    return {
      wmValue,
      freightCost,
      finalCost,
      baseCost,
      insuranceCost,
      isMinimumApplied: Math.max(freightCost, rate.minima) === rate.minima,
      applicableRate: rate.tarifaWM,
      rateRange: null
    }
  }
  
  return null
}

export const getFilteredLCLRates = (
  selectedOrigin: string, 
  selectedDestination: string, 
  actualWeight: number,
  totalVolume: number, 
  insurance?: boolean, 
  insuranceValue?: string
): LCLRate[] => {
  if (!selectedOrigin || !selectedDestination) return []
  
  const filtered = lclRates.filter(rate => 
    rate.origin === selectedOrigin && rate.destination === selectedDestination
  )
  
  // Filter out rates that are not applicable for the current volume and sort by calculated final cost
  const applicableRates = filtered.filter(rate => {
    const calculation = calculateWMRateForRate(rate, actualWeight, totalVolume, insurance, insuranceValue)
    return calculation !== null
  })
  
  // Sort by final cost
  applicableRates.sort((rateA, rateB) => {
    const calcA = calculateWMRateForRate(rateA, actualWeight, totalVolume, insurance, insuranceValue)
    const calcB = calculateWMRateForRate(rateB, actualWeight, totalVolume, insurance, insuranceValue)
    return calcA!.finalCost - calcB!.finalCost
  })
  
  return applicableRates
}

export const getLCLOrigins = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.origin))].sort()
}

export const getLCLDestinations = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.destination))].sort()
}

export const LCLCalculator: React.FC<LCLCalculatorProps> = ({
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
