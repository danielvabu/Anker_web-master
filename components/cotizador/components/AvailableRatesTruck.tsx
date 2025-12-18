"use client"
import React, { useMemo } from "react"
import { Truck, Weight, Route } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  getFilteredTruckRates, 
  formatTruckPrice, 
  getTruckVehicleTypeBadgeColor, 
  getInsuranceCostForTruck, 
  getTotalCostForTruck,
  translateTruckVehicleType
} from "./TruckCalculator"

interface AvailableRatesTruckProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  cargoWeight: string
  vehicleType: string
  insurance?: boolean
  insuranceValue?: string
  doorPickupCost?: number
  doorDeliveryCost?: number
}

export const AvailableRatesTruck: React.FC<AvailableRatesTruckProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  cargoWeight,
  vehicleType,
  insurance = false,
  insuranceValue = "",
  doorPickupCost = 0,
  doorDeliveryCost = 0,
}) => {
  const translations = {
    en: {
      title: "Available Rates",
      bestOption: "Best option",
      noRates: "No rates available for selected criteria",
      selectCriteria: "Please select origin, destination, and enter cargo weight to see available rates",
      baseRate: "Base Rate",
      insuranceCost: "Insurance",
      doorPickup: "Door Pickup",
      doorDelivery: "Door Delivery",
      additionalServices: "Additional Services",
      route: "Route",
      capacity: "Capacity",
      tons: "tons",
      weightRange: "Weight Range"
    },
    es: {
      title: "Tarifas Disponibles",
      bestOption: "Mejor opción",
      noRates: "No hay tarifas disponibles para los criterios seleccionados",
      selectCriteria: "Por favor selecciona origen, destino, e ingresa el peso de carga para ver las tarifas disponibles",
      baseRate: "Tarifa Base",
      insuranceCost: "Seguro",
      doorPickup: "Recogida a Domicilio",
      doorDelivery: "Entrega a Domicilio",
      additionalServices: "Servicios Adicionales",
      route: "Ruta",
      capacity: "Capacidad",
      tons: "toneladas",
      weightRange: "Rango de Peso"
    }
  }

  const T = translations[language]

  // Get filtered truck rates
  const filteredRates = useMemo(() => {
    return getFilteredTruckRates(selectedOrigin, selectedDestination, cargoWeight, vehicleType)
  }, [selectedOrigin, selectedDestination, cargoWeight, vehicleType])

  const getInsuranceCost = () => {
    return getInsuranceCostForTruck(insurance, insuranceValue)
  }

  const getTotalCost = (basePrice: number) => {
    const baseCost = getTotalCostForTruck(basePrice, insurance, insuranceValue)
    return baseCost // No sumamos los door services por diferencias de moneda
  }

  if (!selectedOrigin || !selectedDestination || !cargoWeight) {
    return null
  }

  if (filteredRates.length === 0) {
    return (
      <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            {T.title}
          </h3>
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Truck className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>{T.noRates}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          {T.title}
          {filteredRates.length > 0 && (
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
              {T.bestOption}
            </Badge>
          )}
        </h3>

        <div className="space-y-3">
          {filteredRates.map((rate, index) => (
            <motion.div
              key={rate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-gray-200 dark:border-gray-700 hover:border-[#1C89BB]/50 transition-colors">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
                    {/* Vehicle Type and Price */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge 
                          variant="outline" 
                          className={getTruckVehicleTypeBadgeColor(rate.vehicleType)}
                        >
                          {translateTruckVehicleType(rate.vehicleType, language)}
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold text-[#1C89BB]">
                        {formatTruckPrice(getTotalCost(rate.price))}
                      </div>
                      
                      {/* Door Services - Separate pricing */}
                      {(doorPickupCost > 0 || doorDeliveryCost > 0) && (
                        <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-md border border-green-200 dark:border-green-800">
                          <div className="text-xs font-medium text-green-800 dark:text-green-400 mb-1">
                            {T.additionalServices}:
                          </div>
                          {doorPickupCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {T.doorPickup}: {formatTruckPrice(doorPickupCost)}
                            </div>
                          )}
                          {doorDeliveryCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {T.doorDelivery}: {formatTruckPrice(doorDeliveryCost)}
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <div>{rate.weightRange}</div>
                        {getInsuranceCost() > 0 && (
                          <div className="text-xs space-y-1">
                            <div>{T.baseRate}: {formatTruckPrice(rate.price)}</div>
                            <div className="text-blue-600 dark:text-blue-400">
                              {T.insuranceCost}: {formatTruckPrice(getInsuranceCost() * 2850)}
                            </div>
                          </div>
                        )}
                      </div>
                      {rate.notes && (
                        <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {rate.notes}
                        </div>
                      )}
                    </div>

                    {/* Route Information */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Route className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.route}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.origin} → {rate.destination}
                      </div>
                    </div>

                    {/* Weight Capacity */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Weight className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.capacity}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Hasta {rate.maxWeight} {T.tons}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default AvailableRatesTruck
