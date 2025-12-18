"use client"
import React, { useMemo } from "react"
import { Ship, Calendar, Clock, Info } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { getFilteredFCLRates, getCurrentRateForFCL, getTotalCostForFCL, getInsuranceCostForFCL } from "./FCLCalculator"

interface FCLRate {
  id: string
  origin: string
  originDetails?: string
  destination: string
  carrier: string
  currency: string
  rate20: number
  rate40: number
  rate40HQ: number
  validFrom: string
  validTo: string
  freeTime: string
  notes?: string
}

interface AvailableRatesFCLProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  containerType: "20" | "40" | "40HQ"
  insurance?: boolean
  insuranceValue?: string
  doorPickupCost?: number
  doorDeliveryCost?: number
}

export const AvailableRatesFCL: React.FC<AvailableRatesFCLProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  containerType,
  insurance = false,
  insuranceValue = "",
  doorPickupCost = 0,
  doorDeliveryCost = 0,
}) => {
  const translations = {
    en: {
      title: "Available Rates",
      carrier: "Carrier",
      rate: "Rate",
      validPeriod: "Valid Period",
      freeTime: "Free Time",
      notes: "Notes",
      noRates: "No rates available for selected route",
      selectRoute: "Please select origin and destination ports to see available rates",
      baseRate: "Base Rate",
      insuranceCost: "Insurance",
      doorPickup: "Door Pickup",
      doorDelivery: "Door Delivery",
      additionalServices: "Additional Services",
      totalCost: "Total Cost"
    },
    es: {
      title: "Tarifas Disponibles",
      carrier: "Naviera",
      rate: "Tarifa",
      validPeriod: "Período Válido",
      freeTime: "Tiempo Libre",
      notes: "Notas",
      noRates: "No hay tarifas disponibles para la ruta seleccionada",
      selectRoute: "Por favor selecciona puertos de origen y destino para ver las tarifas disponibles",
      baseRate: "Tarifa Base",
      insuranceCost: "Seguro",
      doorPickup: "Recogida a Domicilio",
      doorDelivery: "Entrega a Domicilio",
      additionalServices: "Servicios Adicionales",
      totalCost: "Costo Total"
    }
  }

  const T = translations[language]

  // Get filtered FCL rates
  const filteredRates = useMemo(() => {
    return getFilteredFCLRates(selectedOrigin, selectedDestination, containerType)
  }, [selectedOrigin, selectedDestination, containerType])

  const getCurrentRate = (rate: FCLRate) => {
    return getCurrentRateForFCL(rate, containerType)
  }

  const getTotalCost = (rate: FCLRate) => {
    const baseCost = getTotalCostForFCL(rate, containerType, insurance, insuranceValue)
    return baseCost // No sumamos los door services por diferencias de moneda
  }

  const getInsuranceCost = () => {
    return getInsuranceCostForFCL(insurance, insuranceValue)
  }

  if (!selectedOrigin || !selectedDestination) {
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
            <Ship className="w-12 h-12 mx-auto mb-3 opacity-50" />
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
          <Badge variant="secondary" className="bg-[#1C89BB]/10 text-[#1C89BB]">
            {filteredRates.length} {filteredRates.length === 1 ? 'option' : 'options'}
          </Badge>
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
                    {/* Carrier and Rate */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="border-[#1C89BB] text-[#1C89BB]">
                          {rate.carrier}
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold text-[#1C89BB]">
                        {rate.currency} ${getTotalCost(rate).toLocaleString()}
                      </div>
                      
                      {/* Door Services - Separate pricing */}
                      {(doorPickupCost > 0 || doorDeliveryCost > 0) && (
                        <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-md border border-green-200 dark:border-green-800">
                          <div className="text-xs font-medium text-green-800 dark:text-green-400 mb-1">
                            {T.additionalServices}:
                          </div>
                          {doorPickupCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {T.doorPickup}: COP ${doorPickupCost.toLocaleString()}
                            </div>
                          )}
                          {doorDeliveryCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {T.doorDelivery}: COP ${doorDeliveryCost.toLocaleString()}
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <div>{containerType}&apos; Container</div>
                        {getInsuranceCost() > 0 && (
                          <div className="text-xs space-y-1">
                            <div>{T.baseRate}: ${getCurrentRate(rate).toLocaleString()}</div>
                            <div className="text-blue-600 dark:text-blue-400">
                              {T.insuranceCost}: ${getInsuranceCost().toFixed(2)}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Valid Period */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.validPeriod}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.validFrom} - {rate.validTo}
                      </div>
                    </div>

                    {/* Free Time */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.freeTime}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.freeTime}
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="lg:col-span-1">
                      {rate.notes && (
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button className="flex items-center gap-1 text-sm text-[#1C89BB] hover:text-[#1C89BB]/80">
                                <Info className="w-4 h-4" />
                                {T.notes}
                              </button>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-sm bg-white dark:bg-gray-900 p-3 shadow-lg border border-gray-200 dark:border-gray-700 text-xs">
                              <p>{rate.notes}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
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

export default AvailableRatesFCL
