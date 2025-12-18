"use client"
import React from "react"
import { Package, Calendar, Clock, Info } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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

interface RateCalculation {
  wmValue: number
  applicableRate: number
  freightCost: number
  baseCost: number
  insuranceCost: number
  finalCost: number
  isMinimumApplied: boolean
  rateRange?: string | null
}

interface AvailableRatesProps {
  language: "en" | "es"
  rates: LCLRate[]
  calculations: (RateCalculation | null)[]
  insurance?: boolean
  insuranceValue?: string
  doorPickupCost?: number
  doorDeliveryCost?: number
  operationType?: "import" | "export"
}

const AvailableRates: React.FC<AvailableRatesProps> = ({
  language,
  rates,
  calculations,
  doorPickupCost = 0,
  doorDeliveryCost = 0,
  operationType = "import",
}) => {
  // Cargos locales para Buenaventura (import/export)
  const buenaventuraCharges = {
    import: [
      { label: "UNSTUFFING", value: "44 USD / W/M (mínimo 75 USD)" },
      { label: "HANDLING", value: "150 USD / BL (mínimo 120 USD)" },
      { label: "COLLECT / PREPAID FEE 3%", value: "3% USD / BL (mínimo 25 USD)" },
      { label: "CARGO RELEASE", value: "35 USD / BL" },
      { label: "DOCUMENTATION", value: "25 USD / BL" },
    ],
    export: [
      { label: "UNSTUFFING", value: "44 USD / W/M (mínimo 75 USD)" },
      { label: "HANDLING", value: "150 USD / BL (mínimo 120 USD)" },
      { label: "COLLECT / PREPAID FEE 3%", value: "3% USD / BL (mínimo 25 USD)" },
      { label: "CARGO RELEASE", value: "35 USD / BL" },
      { label: "DOCUMENTATION", value: "25 USD / BL" },
    ],
  }

  // Cargos locales para Hong Kong (export)
  const hongKongCharges = {
    export: [
      { label: "THC/CFS", value: "27 USD / W/M (mínimo 27 USD)" },
      { label: "DOC", value: "50 USD / BL" },
      { label: "Customs clearance fee", value: "54 USD / BL" },
      { label: "VGM", value: "15 USD / BL" },
      { label: "EIS", value: "15 USD / BL" },
      { label: "Handling", value: "20 USD / BL" },
    ],
  }
  // Translations
  const T = language === "en" 
    ? {
        title: "Available Rates",
        noRates: "No rates available for this route",
        minimumApplied: "Minimum applied",
        blFee: "B/L Fee",
        transitTime: "Transit Time",
        frequency: "Frequency",
        validity: "Validity",
        days: "days",
        weekly: "Weekly",
        biweekly: "Biweekly",
        direct: "DIRECT",
        via: "VIA",
        chargeableWM: "Chargeable W/M",
        wmUnit: "CBM"
      }
    : {
        title: "Tarifas Disponibles",
        noRates: "No hay tarifas disponibles para esta ruta",
        minimumApplied: "Mínimo aplicado",
        blFee: "Tarifa B/L",
        transitTime: "Tiempo de Tránsito",
        frequency: "Frecuencia",
        validity: "Validez",
        days: "días",
        weekly: "Semanal",
        biweekly: "Quincenal",
        direct: "DIRECTO",
        via: "VIA",
        chargeableWM: "W/M Facturable",
        wmUnit: "CBM"
      }

  const formatFrequency = (frequency: string) => {
    switch (frequency) {
      case "SEMANAL": return T.weekly
      case "QUINCENAL": return T.biweekly
      default: return frequency
    }
  }

  const formatRoute = (route: string) => {
    if (route === "DIRECTO") return T.direct
    if (route.includes("VIA")) return route.replace("VIA", T.via)
    return route
  }

  // Helper function to get base cost without door services
  const getBaseCostWithInsurance = (calculation: RateCalculation) => {
    return calculation.finalCost // Solo costo base + seguro, sin door services
  }

  // Filter out rates without valid calculations
  const validRatesWithCalculations = rates
    .map((rate, index) => ({ rate, calculation: calculations[index] }))
    .filter(({ calculation }) => calculation !== null)
    .sort((a, b) => getBaseCostWithInsurance(a.calculation!) - getBaseCostWithInsurance(b.calculation!))

  if (validRatesWithCalculations.length === 0) {
    return (
      <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            {T.title}
          </h3>
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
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
            {validRatesWithCalculations.length} {validRatesWithCalculations.length === 1 ? 'option' : 'options'}
          </Badge>
        </h3>

        <div className="space-y-3">
          {validRatesWithCalculations.map(({ rate, calculation }, index) => (
            <motion.div
              key={rate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-gray-200 dark:border-gray-700 hover:border-[#1C89BB]/50 transition-colors">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 items-center">
                    {/* Rate Information */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="border-[#1C89BB] text-[#1C89BB]">
                          {rate.code}
                        </Badge>
                        <Badge 
                          variant={rate.route === "DIRECTO" ? "default" : "secondary"} 
                          className={rate.route === "DIRECTO" ? "bg-green-100 text-green-800 border-green-200" : ""}
                        >
                          {formatRoute(rate.route)}
                        </Badge>
                        {calculation!.rateRange && (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
                            {calculation!.rateRange}
                          </Badge>
                        )}
                      </div>
                      {/* Calculated Final Cost */}
                      <div className="text-2xl font-bold text-[#1C89BB]">
                        {rate.currency} ${getBaseCostWithInsurance(calculation!).toFixed(2)}
                      </div>

                      {/* Comentario de costos adicionales para SHENZHEN (origin charges - siempre) */}
                      {rate.origin.toUpperCase() === "SHENZHEN" && (
                        <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-md border border-yellow-300 dark:border-yellow-800">
                          <div className="text-xs font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                            {language === "en"
                              ? "Additional local charges for SHENZHEN (not included in the above rate):"
                              : "Costos locales adicionales para SHENZHEN (no incluidos en la tarifa mostrada):"}
                          </div>
                          <ul className="text-xs text-yellow-900 dark:text-yellow-200 list-disc pl-4">
                            <li>DOC: 83 USD / BL</li>
                            <li>CFS: 13 USD / CBM (mínimo 13 USD)</li>
                            <li>Customs Fee: 54 USD / BL</li>
                            <li>Handling: 58 USD / BL</li>
                            <li>VGM: 15 USD / BL</li>
                          </ul>
                        </div>
                      )}

                      {/* Comentario de cargos locales para HONG KONG (origin charges - siempre) */}
                      {rate.origin.toUpperCase() === "HONG KONG" && (
                        <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-md border border-yellow-300 dark:border-yellow-800">
                          <div className="text-xs font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                            {language === "en"
                              ? "Local charges for HONG KONG (not included in the above rate):"
                              : "Cargos locales para HONG KONG (no incluidos en la tarifa mostrada):"}
                          </div>
                          <ul className="text-xs text-yellow-900 dark:text-yellow-200 list-disc pl-4">
                            {hongKongCharges.export.map((item, idx) => (
                              <li key={item.label + idx}><span className="font-semibold">{item.label}:</span> {item.value}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Comentario de cargos locales para BUENAVENTURA (destination charges - siempre) */}
                      {rate.destination.toUpperCase() === "BUENAVENTURA" && (
                        <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-md border border-yellow-300 dark:border-yellow-800">
                          <div className="text-xs font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                            {language === "en"
                              ? `Local charges for BUENAVENTURA (${operationType === "import" ? "Import" : "Export"}) (not included in the above rate):`
                              : `Cargos locales para BUENAVENTURA (${operationType === "import" ? "Importación" : "Exportación"}) (no incluidos en la tarifa mostrada):`}
                          </div>
                          <ul className="text-xs text-yellow-900 dark:text-yellow-200 list-disc pl-4">
                            {buenaventuraCharges[operationType].map((item, idx) => (
                              <li key={item.label + idx}><span className="font-semibold">{item.label}:</span> {item.value}</li>
                            ))}
                          </ul>
                          <div className="text-[10px] mt-1 text-yellow-800 dark:text-yellow-300">
                            ANKER LOGISTICA Y CARGA SAS - KAREN ROSERO - pricing3@ankerlogistica.com - (+57) 3156849242
                          </div>
                        </div>
                      )}
                      {/* Door Services - Separate pricing */}
                      {(doorPickupCost > 0 || doorDeliveryCost > 0) && (
                        <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-md border border-green-200 dark:border-green-800">
                          <div className="text-xs font-medium text-green-800 dark:text-green-400 mb-1">
                            {language === "en" ? "Additional Services" : "Servicios Adicionales"}:
                          </div>
                          {doorPickupCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {language === "en" ? "Door Pickup" : "Recogida a Domicilio"}: COP ${doorPickupCost.toLocaleString()}
                            </div>
                          )}
                          {doorDeliveryCost > 0 && (
                            <div className="text-sm text-green-700 dark:text-green-300">
                              • {language === "en" ? "Door Delivery" : "Entrega a Domicilio"}: COP ${doorDeliveryCost.toLocaleString()}
                            </div>
                          )}
                        </div>
                      )}
                      {/* W/M Calculation Details */}
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <div className="font-medium text-gray-700 dark:text-gray-300">
                          {T.chargeableWM}: {calculation!.wmValue.toFixed(3)} {T.wmUnit}
                        </div>
                        <div>{calculation!.wmValue.toFixed(3)} {T.wmUnit} × ${calculation!.applicableRate} = ${calculation!.freightCost.toFixed(2)}</div>
                        {calculation!.isMinimumApplied && (
                          <div className="text-orange-600 dark:text-orange-400">
                            {T.minimumApplied}: ${rate.minima}
                          </div>
                        )}
                        <div className="text-xs">
                          {T.blFee}: ${rate.blFee} (adicional)
                        </div>
                        {calculation!.insuranceCost > 0 && (
                          <div className="text-blue-600 dark:text-blue-400 text-xs">
                            {language === "en" ? "Insurance" : "Seguro"}: ${calculation!.insuranceCost.toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                    {/* Destination Info */}
                    <div className="lg:col-span-1">
                      <div className="text-sm font-medium">{rate.destinationCountry}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{rate.destination}</div>
                    </div>
                    {/* Transit Time */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.transitTime}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.transitTime} {T.days}
                      </div>
                    </div>
                    {/* Frequency */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.frequency}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {formatFrequency(rate.frequency)}
                      </div>
                    </div>
                    {/* Validity */}
                    <div className="lg:col-span-1">
                      <div className="flex items-center gap-1 mb-1">
                        <Info className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{T.validity}</span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rate.validity}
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

export default AvailableRates
