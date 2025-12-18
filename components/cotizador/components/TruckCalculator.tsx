"use client"
import React, { useMemo } from "react"
import { Truck } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import AvailableRatesTruck from "./AvailableRatesTruck"

interface TruckRate {
  id: string
  origin: string
  destination: string
  vehicleType: string
  weightRange: string
  maxWeight: number
  price: number
  currency: string
  notes?: string
}

interface TruckCalculatorProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  cargoWeight: string
  vehicleType: string
  showResults?: boolean
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
  onCargoWeightChange: (value: string) => void
  onVehicleTypeChange: (value: string) => void
  // Insurance props
  insurance?: boolean
  insuranceValue?: string
  // Address props for door services
  pickupAddress?: string
  deliveryAddress?: string
  onPickupAddressChange?: (value: string) => void
  onDeliveryAddressChange?: (value: string) => void
  showPickupAddress?: boolean
  showDeliveryAddress?: boolean
  // New prop to indicate if this is for door service (auto-calculated weight)
  isDoorService?: boolean
}

// Truck rates data based on your provided information
const truckRates: TruckRate[] = [
  // BUENAVENTURA - PEREIRA - PATINETAS
  {
    id: "1",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 08 TON",
    maxWeight: 8,
    price: 2600000,
    currency: "COP"
  },
  {
    id: "2",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 11 TON",
    maxWeight: 11,
    price: 2600000,
    currency: "COP"
  },
  {
    id: "3",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 13 TON",
    maxWeight: 13,
    price: 2600000,
    currency: "COP"
  },
  {
    id: "4",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 15 TON",
    maxWeight: 15,
    price: 2700000,
    currency: "COP"
  },
  {
    id: "5",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 16 TON",
    maxWeight: 16,
    price: 2700000,
    currency: "COP"
  },
  {
    id: "6",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 17 TON",
    maxWeight: 17,
    price: 2800000,
    currency: "COP"
  },
  {
    id: "7",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 18 TON",
    maxWeight: 18,
    price: 2800000,
    currency: "COP"
  },
  {
    id: "8",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 19 TON",
    maxWeight: 19,
    price: 2900000,
    currency: "COP"
  },
  {
    id: "9",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 20 TON",
    maxWeight: 20,
    price: 2900000,
    currency: "COP"
  },
  {
    id: "10",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 21 TON",
    maxWeight: 21,
    price: 3050000,
    currency: "COP"
  },
  {
    id: "11",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 22 TON",
    maxWeight: 22,
    price: 3100000,
    currency: "COP"
  },
  // BUENAVENTURA - PEREIRA - T. MULA 2 EJES CONTENEDOR 40
  {
    id: "12",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 23 TON",
    maxWeight: 23,
    price: 3100000,
    currency: "COP"
  },
  {
    id: "13",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 24 TON",
    maxWeight: 24,
    price: 3300000,
    currency: "COP"
  },
  {
    id: "14",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 26 TON",
    maxWeight: 26,
    price: 3300000,
    currency: "COP"
  },
  {
    id: "15",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 28 TON",
    maxWeight: 28,
    price: 3700000,
    currency: "COP"
  },
  {
    id: "16",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 29 TON",
    maxWeight: 29,
    price: 3700000,
    currency: "COP"
  },
  {
    id: "17",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 32 TON",
    maxWeight: 32,
    price: 3850000,
    currency: "COP"
  },
  {
    id: "18",
    origin: "BUENAVENTURA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 34 TON",
    maxWeight: 34,
    price: 3850000,
    currency: "COP"
  },
  // CARTAGENA - PEREIRA - PATINETAS
  {
    id: "19",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 08 TON",
    maxWeight: 8,
    price: 6250000,
    currency: "COP"
  },
  {
    id: "20",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 11 TON",
    maxWeight: 11,
    price: 6250000,
    currency: "COP"
  },
  {
    id: "21",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 13 TON",
    maxWeight: 13,
    price: 6250000,
    currency: "COP"
  },
  {
    id: "22",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 15 TON",
    maxWeight: 15,
    price: 6250000,
    currency: "COP"
  },
  {
    id: "23",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 16 TON",
    maxWeight: 16,
    price: 6350000,
    currency: "COP"
  },
  {
    id: "24",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 17 TON",
    maxWeight: 17,
    price: 6500000,
    currency: "COP"
  },
  {
    id: "25",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 18 TON",
    maxWeight: 18,
    price: 6500000,
    currency: "COP"
  },
  {
    id: "26",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 19 TON",
    maxWeight: 19,
    price: 7000000,
    currency: "COP"
  },
  {
    id: "27",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 20 TON",
    maxWeight: 20,
    price: 7350000,
    currency: "COP"
  },
  {
    id: "28",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 21 TON",
    maxWeight: 21,
    price: 7350000,
    currency: "COP"
  },
  {
    id: "29",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "PATINETA",
    weightRange: "HASTA 22 TON",
    maxWeight: 22,
    price: 7350000,
    currency: "COP"
  },
  // CARTAGENA - PEREIRA - T. MULA 2 EJES CONTENEDOR 40
  {
    id: "30",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 23 TON",
    maxWeight: 23,
    price: 7900000,
    currency: "COP"
  },
  {
    id: "31",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 24 TON",
    maxWeight: 24,
    price: 7900000,
    currency: "COP"
  },
  {
    id: "32",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 26 TON",
    maxWeight: 26,
    price: 8750000,
    currency: "COP"
  },
  {
    id: "33",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 28 TON",
    maxWeight: 28,
    price: 8750000,
    currency: "COP"
  },
  {
    id: "34",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 29 TON",
    maxWeight: 29,
    price: 8750000,
    currency: "COP"
  },
  {
    id: "35",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 32 TON",
    maxWeight: 32,
    price: 8900000,
    currency: "COP"
  },
  {
    id: "36",
    origin: "CARTAGENA",
    destination: "PEREIRA",
    vehicleType: "T. MULA 2 EJES CONTENEDOR 40",
    weightRange: "HASTA 34 TON",
    maxWeight: 34,
    price: 9100000,
    currency: "COP"
  }
]

// Utility functions for Truck calculations - exported for reuse
export const getTruckOrigins = () => {
  const uniqueOrigins = [...new Set(truckRates.map(rate => rate.origin))].sort()
  return uniqueOrigins
}

export const getTruckDestinations = () => {
  const uniqueDestinations = [...new Set(truckRates.map(rate => rate.destination))].sort()
  return uniqueDestinations
}

export const getTruckVehicleTypes = () => {
  const uniqueTypes = [...new Set(truckRates.map(rate => rate.vehicleType))].sort()
  return uniqueTypes
}

export const getFilteredTruckRates = (selectedOrigin: string, selectedDestination: string, cargoWeight: string, vehicleType: string) => {
  if (!selectedOrigin || !selectedDestination || !cargoWeight) return []
  
  const weight = parseFloat(cargoWeight)
  if (isNaN(weight)) return []
  
  // Auto-select vehicle type if not provided
  const autoSelectedVehicleType = vehicleType || getAutoSelectedVehicleType(cargoWeight)
  
  const rates = truckRates.filter(rate => 
    rate.origin === selectedOrigin && 
    rate.destination === selectedDestination &&
    weight <= rate.maxWeight &&
    rate.vehicleType === autoSelectedVehicleType
  )
  
  // Sort by price (ascending) and return only the cheapest option
  const sortedRates = rates.sort((a, b) => a.price - b.price)
  return sortedRates.length > 0 ? [sortedRates[0]] : []
}

export const formatTruckPrice = (price: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)
}

export const getTruckVehicleTypeBadgeColor = (type: string) => {
  switch (type) {
    case "PATINETA": return "bg-blue-100 text-blue-800 border-blue-200"
    case "T. MULA 2 EJES CONTENEDOR 40": return "bg-green-100 text-green-800 border-green-200"
    default: return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export const getInsuranceCostForTruck = (insurance: boolean, insuranceValue: string) => {
  return insurance && insuranceValue ? parseFloat(insuranceValue) * 0.0035 : 0
}

export const getTotalCostForTruck = (basePrice: number, insurance: boolean, insuranceValue: string) => {
  const insuranceCost = getInsuranceCostForTruck(insurance, insuranceValue)
  return basePrice + (insuranceCost * 2850) // Convert USD to COP approximately
}

export const getAutoSelectedVehicleType = (cargoWeight: string) => {
  if (!cargoWeight) return ""
  
  const weight = parseFloat(cargoWeight)
  if (isNaN(weight)) return ""
  
  // Logic based on weight ranges from the data:
  // PATINETA: up to 22 tons
  // T. MULA 2 EJES CONTENEDOR 40: 23+ tons
  if (weight <= 22) {
    return "PATINETA"
  } else {
    return "T. MULA 2 EJES CONTENEDOR 40"
  }
}

export const translateTruckVehicleType = (type: string, language: "en" | "es") => {
  const translations = {
    en: {
      patineta: "Flatbed Truck",
      mula: "Semi-Trailer"
    },
    es: {
      patineta: "Patineta",
      mula: "Tractomula"
    }
  }
  
  const T = translations[language]
  
  switch (type) {
    case "PATINETA": return T.patineta
    case "T. MULA 2 EJES CONTENEDOR 40": return T.mula
    default: return type
  }
}

export const TruckCalculator: React.FC<TruckCalculatorProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  cargoWeight,
  vehicleType,
  showResults = false,
  onOriginChange,
  onDestinationChange,
  onCargoWeightChange,
  insurance = false,
  insuranceValue = "",
  pickupAddress = "",
  deliveryAddress = "",
  onPickupAddressChange,
  onDeliveryAddressChange,
  showPickupAddress = false,
  showDeliveryAddress = false,
  isDoorService = false
}) => {
  const translations = {
    en: {
      title: "Ground Transportation Calculator",
      origin: "Origin",
      destination: "Destination", 
      cargoWeight: isDoorService ? "Cargo Weight (tons) - Auto-calculated" : "Cargo Weight (tons)",
      vehicleType: "Auto-Selected Vehicle Type",
      selectOrigin: "Select origin",
      selectDestination: "Select destination",
      enterWeight: isDoorService ? "Calculated from CARGO DETAILS" : "Enter weight in tons",
      autoSelected: "Auto-selected based on weight",
      pickupAddress: "Pickup Address",
      deliveryAddress: "Delivery Address",
      enterPickupAddress: "Enter pickup address",
      enterDeliveryAddress: "Enter delivery address"
    },
    es: {
      title: "Calculadora Transporte Terrestre",
      origin: "Origen",
      destination: "Destino",
      cargoWeight: isDoorService ? "Peso Carga (toneladas) - Auto-calculado" : "Peso Carga (toneladas)",
      vehicleType: "Tipo de Vehículo Auto-Seleccionado",
      selectOrigin: "Seleccionar origen",
      selectDestination: "Seleccionar destino",
      enterWeight: isDoorService ? "Calculado desde DETALLES DE LA CARGA" : "Ingresa peso en toneladas",
      autoSelected: "Auto-seleccionado basado en el peso",
      pickupAddress: "Dirección de Recogida",
      deliveryAddress: "Dirección de Entrega",
      enterPickupAddress: "Ingrese dirección de recogida",
      enterDeliveryAddress: "Ingrese dirección de entrega"
    }
  }

  const T = translations[language]

  // Get unique origins and destinations using exported utility functions
  const origins = useMemo(() => getTruckOrigins(), [])
  const destinations = useMemo(() => getTruckDestinations(), [])
  
  // Auto-select vehicle type based on cargo weight
  const autoSelectedVehicleType = useMemo(() => {
    return getAutoSelectedVehicleType(cargoWeight)
  }, [cargoWeight])

  return (
    <>
      <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Truck className="w-5 h-5 text-[#1C89BB]" />
          {T.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        {/* Selection Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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

          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.cargoWeight} *
            </label>
            <Input
              type="number"
              step="0.1"
              min="0"
              placeholder={T.enterWeight}
              value={cargoWeight}
              onChange={isDoorService ? undefined : (e) => onCargoWeightChange(e.target.value)}
              readOnly={isDoorService}
              className={`border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] ${
                isDoorService ? 'bg-gray-50 dark:bg-gray-600 cursor-not-allowed' : ''
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.vehicleType}
            </label>
            <div className="h-10 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md flex items-center text-sm">
              {autoSelectedVehicleType ? (
                <span className="text-[#1C89BB] font-medium">
                  {translateTruckVehicleType(autoSelectedVehicleType, language)}
                </span>
              ) : (
                <span className="text-gray-500 italic">
                  {T.autoSelected}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Address Fields - shown based on service type */}
        {(showPickupAddress || showDeliveryAddress) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            {showPickupAddress && (
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  {T.pickupAddress} *
                </label>
                <Input
                  type="text"
                  placeholder={T.enterPickupAddress}
                  value={pickupAddress}
                  onChange={(e) => onPickupAddressChange?.(e.target.value)}
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]"
                />
              </div>
            )}
            
            {showDeliveryAddress && (
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  {T.deliveryAddress} *
                </label>
                <Input
                  type="text"
                  placeholder={T.enterDeliveryAddress}
                  value={deliveryAddress}
                  onChange={(e) => onDeliveryAddressChange?.(e.target.value)}
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]"
                />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>

    {/* Show results section if showResults is true */}
    {showResults && selectedOrigin && selectedDestination && cargoWeight && (
      <div className="mt-6">
        <AvailableRatesTruck
          language={language}
          selectedOrigin={selectedOrigin}
          selectedDestination={selectedDestination}
          cargoWeight={cargoWeight}
          vehicleType={vehicleType || autoSelectedVehicleType}
          insurance={insurance}
          insuranceValue={insuranceValue}
        />
      </div>
    )}
    </>
  )
}
