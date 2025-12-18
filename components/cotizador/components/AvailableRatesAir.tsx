"use client"
import React, { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Clock, MapPin, AlertCircle, Info } from "lucide-react"
import { motion } from "framer-motion"
import { 
  getFilteredAirRates, 
  calculateAirFreightCost, 
  calculateChargeableWeight,
  type AirRateCalculation 
} from "../data/airRates"

interface AirPackage {
  id: string
  length: string
  width: string
  height: string
  weight: string
  dimensionUnit?: string
}

interface AvailableRatesAirProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  airPackages: AirPackage[]
  insurance?: boolean
  insuranceValue?: string
  doorPickupCost?: number
  doorDeliveryCost?: number
}

const AvailableRatesAir: React.FC<AvailableRatesAirProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  airPackages,
  insurance = false,
  insuranceValue = "",
  doorPickupCost = 0,
  doorDeliveryCost = 0
}) => {
  const translations = {
    en: {
      title: "Available Air Freight Rates",
      agent: "Agent",
      airline: "Airline",
      rate: "Rate",
      chargeableWeight: "Chargeable Weight",
      actualWeight: "Actual Weight",
      volumetricWeight: "Volumetric Weight",
      frequency: "Frequency",
      transitTime: "Transit Time",
      via: "Via",
      charges: "Local Charges",
      additionalCharges: "Additional Charges",
      validity: "Validity",
      comments: "Important Comments",
      noRates: "No rates available for selected route",
      selectRoute: "Please select origin and destination airports to see available rates",
      enterPackages: "Please enter package dimensions and weight to calculate rates",
      freightCost: "Freight Cost",
      insuranceCost: "Insurance",
      doorPickup: "Door Pickup",
      doorDelivery: "Door Delivery",
      totalCost: "Total Cost",
      minimumApplied: "Minimum applied",
      validateCase: "Validate per case",
      days: "days",
      kg: "kg",
      rateRange: "Rate Range"
    },
    es: {
      title: "Tarifas Disponibles Carga Aérea",
      agent: "Agente",
      airline: "Aerolínea",
      rate: "Tarifa",
      chargeableWeight: "Peso Facturable",
      actualWeight: "Peso Real",
      volumetricWeight: "Peso Volumétrico",
      frequency: "Frecuencia",
      transitTime: "Tiempo de Tránsito",
      via: "Vía",
      charges: "Cargos Locales",
      additionalCharges: "Cargos Adicionales",
      validity: "Vigencia",
      comments: "Comentarios Importantes",
      noRates: "No hay tarifas disponibles para la ruta seleccionada",
      selectRoute: "Por favor selecciona aeropuertos de origen y destino para ver las tarifas disponibles",
      enterPackages: "Por favor ingresa las dimensiones y peso de los paquetes para calcular las tarifas",
      freightCost: "Costo de Flete",
      insuranceCost: "Seguro",
      doorPickup: "Recogida a Domicilio",
      doorDelivery: "Entrega a Domicilio",
      totalCost: "Costo Total",
      minimumApplied: "Mínimo aplicado",
      validateCase: "Validar por caso",
      days: "días",
      kg: "kg",
      rateRange: "Rango de Tarifa"
    }
  }

  const T = translations[language]

  // Calculate total weight and volume from packages
  const { totalWeight, totalVolume } = useMemo(() => {
    if (!airPackages || airPackages.length === 0) {
      return { totalWeight: 0, totalVolume: 0 }
    }

    let weight = 0
    let volume = 0

    airPackages.forEach(pkg => {
      const pkgWeight = parseFloat(pkg.weight) || 0
      weight += pkgWeight

      const length = parseFloat(pkg.length) || 0
      const width = parseFloat(pkg.width) || 0
      const height = parseFloat(pkg.height) || 0

      if (length > 0 && width > 0 && height > 0) {
        let pkgVolume = (length * width * height) / 1000000 // Convert from cm³ to m³
        
        // Convert to cm³ if dimension unit is inches
        if (pkg.dimensionUnit === 'inches') {
          pkgVolume = (length * width * height) / 61024 // Convert from in³ to m³
        }
        
        volume += pkgVolume
      }
    })

    return { totalWeight: weight, totalVolume: volume }
  }, [airPackages])

  // Get filtered air rates
  const filteredRates = useMemo(() => {
    return getFilteredAirRates(selectedOrigin, selectedDestination)
  }, [selectedOrigin, selectedDestination])

  // Calculate rates for each air rate
  const rateCalculations = useMemo(() => {
    if (!filteredRates.length || totalWeight === 0) return []
    
    return filteredRates.map(rate => ({
      rate,
      calculation: calculateAirFreightCost(rate, totalWeight, totalVolume, insurance, insuranceValue)
    }))
  }, [filteredRates, totalWeight, totalVolume, insurance, insuranceValue])

  const formatCurrency = (amount: number | string, currency: string) => {
    if (typeof amount === 'string') return amount
    return `${currency} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const getInsuranceCost = () => {
    if (!insurance || !insuranceValue) return 0
    const insValue = parseFloat(insuranceValue)
    return !isNaN(insValue) ? insValue * 0.002 : 0
  }

  const getTotalCost = (calculation: AirRateCalculation) => {
    if (typeof calculation.totalCost === 'string') return calculation.totalCost
    
    const insuranceCost = getInsuranceCost()
    return calculation.totalCost + insuranceCost + doorPickupCost + doorDeliveryCost
  }

  if (!selectedOrigin || !selectedDestination) {
    return (
      <Card className="border-orange-200 bg-orange-50/50 dark:border-orange-900/40 dark:bg-gray-800/60">
        <CardContent className="p-6 text-center">
          <AlertCircle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
          <p className="text-orange-700 dark:text-orange-300">{T.selectRoute}</p>
        </CardContent>
      </Card>
    )
  }

  if (!airPackages || airPackages.length === 0 || totalWeight === 0) {
    return (
      <Card className="border-orange-200 bg-orange-50/50 dark:border-orange-900/40 dark:bg-gray-800/60">
        <CardContent className="p-6 text-center">
          <AlertCircle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
          <p className="text-orange-700 dark:text-orange-300">{T.enterPackages}</p>
        </CardContent>
      </Card>
    )
  }

  if (filteredRates.length === 0) {
    return (
      <Card className="border-orange-200 bg-orange-50/50 dark:border-orange-900/40 dark:bg-gray-800/60">
        <CardContent className="p-6 text-center">
          <AlertCircle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
          <p className="text-orange-700 dark:text-orange-300">{T.noRates}</p>
        </CardContent>
      </Card>
    )
  }

  const chargeableWeight = calculateChargeableWeight(totalWeight, totalVolume)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Chargeable Weight Calculation Info */}
      <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-gray-800/60">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900 dark:text-blue-100">
                {language === "en" ? "Chargeable Weight Calculation (Air Freight)" : "Cálculo de Peso Facturable (Carga Aérea)"}
              </h4>
              <div className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <div>
                  {language === "en" ? "Actual Weight" : "Peso Real"}: {totalWeight.toFixed(2)} kg
                </div>
                <div>
                  {language === "en" ? "Volume" : "Volumen"}: {totalVolume.toFixed(3)} m³
                </div>
                <div>
                  {language === "en" ? "Volumetric Weight" : "Peso Volumétrico"}: {(totalVolume * 166.6667).toFixed(2)} kg (1 m³ = 166.67 kg for Air)
                </div>
                <div className="font-medium pt-1 border-t border-blue-300 dark:border-blue-700">
                  {language === "en" ? "Chargeable Weight" : "Peso Facturable"}: {chargeableWeight.toFixed(2)} kg
                  {chargeableWeight === totalWeight 
                    ? (language === "en" ? " (using actual weight)" : " (usando peso real)")
                    : (language === "en" ? " (using volumetric weight)" : " (usando peso volumétrico)")
                  }
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <CardHeader className="p-4 sm:p-5">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            <Plane className="w-5 h-5 text-[#1C89BB]" />
            {T.title}
          </CardTitle>
          {/* Weight Summary */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mt-2">
            <div className="flex items-center gap-1">
              <span className="font-medium">{T.actualWeight}:</span>
              <span>{totalWeight.toFixed(2)} {T.kg}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">{T.volumetricWeight}:</span>
              <span>{(totalVolume * 166.6667).toFixed(2)} {T.kg}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">{T.chargeableWeight}:</span>
              <span className="text-[#1C89BB] font-semibold">{chargeableWeight.toFixed(2)} {T.kg}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-5">
          <div className="space-y-4">
            {rateCalculations.map(({ rate, calculation }, index) => (
              <motion.div
                key={rate.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                {/* Rate Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                  <div className="flex items-center gap-3 mb-2 sm:mb-0">
                    <div>
                      <h4 className="font-semibold text-[#1C89BB]">{rate.agent}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.airline} • {rate.country}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {typeof calculation.totalCost === 'string' ? (
                      <Badge variant="outline" className="text-orange-600 border-orange-600">
                        {T.validateCase}
                      </Badge>
                    ) : (
                      <div>
                        <div className="text-2xl font-bold text-[#1C89BB]">
                          {formatCurrency(getTotalCost(calculation), rate.currency)}
                        </div>
                        {calculation.isMinimumApplied && (
                          <Badge variant="outline" className="text-xs mt-1">
                            {T.minimumApplied}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Route Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">
                      <strong>{rate.origin}</strong> → <strong>{rate.destination}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{rate.transitTime}</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">{T.frequency}:</span> {rate.frequency}
                  </div>
                </div>

                {/* Rate Details */}
                {typeof calculation.totalCost !== 'string' && (
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3 mb-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{T.rateRange}:</span>
                        <div className="font-semibold">{calculation.rateRange}</div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{T.rate}:</span>
                        <div className="font-semibold">
                          {typeof calculation.applicableRate === 'number' 
                            ? `${calculation.applicableRate.toFixed(2)}`
                            : calculation.applicableRate
                          }
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{T.freightCost}:</span>
                        <div className="font-semibold">
                          {formatCurrency(calculation.freightCost, rate.currency)}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600 dark:text-gray-400">{T.validity}:</span>
                        <div className="font-semibold">{rate.validity}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Additional Services Breakdown */}
                {(insurance || doorPickupCost > 0 || doorDeliveryCost > 0) && typeof calculation.totalCost !== 'string' && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-3">
                    <h5 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Cost Breakdown:</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                      <div className="flex justify-between">
                        <span>{T.freightCost}:</span>
                        <span className="font-semibold">{formatCurrency(calculation.freightCost, rate.currency)}</span>
                      </div>
                      {insurance && (
                        <div className="flex justify-between">
                          <span>{T.insuranceCost}:</span>
                          <span className="font-semibold">{formatCurrency(getInsuranceCost(), rate.currency)}</span>
                        </div>
                      )}
                      {doorPickupCost > 0 && (
                        <div className="flex justify-between">
                          <span>{T.doorPickup}:</span>
                          <span className="font-semibold">{formatCurrency(doorPickupCost, rate.currency)}</span>
                        </div>
                      )}
                      {doorDeliveryCost > 0 && (
                        <div className="flex justify-between">
                          <span>{T.doorDelivery}:</span>
                          <span className="font-semibold">{formatCurrency(doorDeliveryCost, rate.currency)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Additional Information */}
                <div className="space-y-2">
                  {rate.via && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-600 dark:text-gray-400">{T.via}:</span>
                      <span className="ml-2">{rate.via}</span>
                    </div>
                  )}
                  
                  {rate.charges && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        {T.charges}:
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-4">{rate.charges}</p>
                    </div>
                  )}

                  {rate.additionalCharges && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {T.additionalCharges}:
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-4">{rate.additionalCharges}</p>
                    </div>
                  )}

                  {rate.importantComments && rate.importantComments !== 'NA' && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {T.comments}:
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 ml-4">{rate.importantComments}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default AvailableRatesAir
