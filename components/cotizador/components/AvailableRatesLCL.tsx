"use client"
import React, { useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Info } from "lucide-react"
import AvailableRates from "./AvailableRates"
import { 
  getFilteredLCLRates, 
  calculateTotalVolumeFromPackages, 
  calculateTotalWeightFromPackages,
  calculateLCLChargeableWM,
  calculateWMRateForRate,
  type LCLPackage 
} from "./LCLCalculator"

interface AvailableRatesLCLProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  airPackages: LCLPackage[]
  insurance?: boolean
  insuranceValue?: string
  doorPickupCost?: number
  doorDeliveryCost?: number
  operationType?: "import" | "export"
}

const AvailableRatesLCL: React.FC<AvailableRatesLCLProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  airPackages,
  insurance,
  insuranceValue,
  doorPickupCost = 0,
  doorDeliveryCost = 0,
  operationType = "import"
}) => {
  const totalVolume = useMemo(() => {
    return calculateTotalVolumeFromPackages(airPackages)
  }, [airPackages])

  const totalWeight = useMemo(() => {
    return calculateTotalWeightFromPackages(airPackages)
  }, [airPackages])

  const filteredRates = useMemo(() => {
    if (!selectedOrigin || !selectedDestination || !airPackages || airPackages.length === 0) {
      return []
    }

    // Check if packages have all required dimensions and weight
    const hasCompleteData = airPackages.every(pkg => 
      pkg.length && pkg.width && pkg.height && pkg.weight &&
      parseFloat(pkg.length) > 0 && parseFloat(pkg.width) > 0 && 
      parseFloat(pkg.height) > 0 && parseFloat(pkg.weight) > 0
    )

    if (!hasCompleteData) {
      return []
    }

    return getFilteredLCLRates(selectedOrigin, selectedDestination, totalWeight, totalVolume, insurance, insuranceValue)
  }, [selectedOrigin, selectedDestination, airPackages, totalWeight, totalVolume, insurance, insuranceValue])

  const calculations = useMemo(() => {
    return filteredRates.map(rate => 
      calculateWMRateForRate(rate, totalWeight, totalVolume, insurance, insuranceValue)
    )
  }, [filteredRates, totalWeight, totalVolume, insurance, insuranceValue])

  const chargeableWM = useMemo(() => {
    return calculateLCLChargeableWM(totalWeight, totalVolume)
  }, [totalWeight, totalVolume])

  // Don't render if no valid data
  if (!selectedOrigin || !selectedDestination || !airPackages || airPackages.length === 0) {
    return null
  }

  // Check if packages have complete dimensions and weight
  const hasCompleteData = airPackages.every(pkg => 
    pkg.length && pkg.width && pkg.height && pkg.weight &&
    parseFloat(pkg.length) > 0 && parseFloat(pkg.width) > 0 && 
    parseFloat(pkg.height) > 0 && parseFloat(pkg.weight) > 0
  )

  if (!hasCompleteData) {
    return null
  }

  return (
    <div className="space-y-4">
      {/* W/M Calculation Info */}
      <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-gray-800/60">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900 dark:text-blue-100">
                {language === "en" ? "Chargeable Weight/Measurement (W/M) Calculation" : "Cálculo de Peso/Medida Facturable (W/M)"}
              </h4>
              <div className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <div>
                  {language === "en" ? "Actual Weight" : "Peso Real"}: {totalWeight.toFixed(2)} kg
                </div>
                <div>
                  {language === "en" ? "Weight in CBM" : "Peso en CBM"}: {(totalWeight / 1000).toFixed(3)} CBM (÷ 1000)
                </div>
                <div>
                  {language === "en" ? "Volume" : "Volumen"}: {totalVolume.toFixed(3)} CBM
                </div>
                <div className="font-medium pt-1 border-t border-blue-300 dark:border-blue-700">
                  {language === "en" ? "Chargeable W/M" : "W/M Facturable"}: {chargeableWM.toFixed(3)} CBM
                  {chargeableWM === (totalWeight / 1000) 
                    ? (language === "en" ? " (using weight)" : " (usando peso)")
                    : (language === "en" ? " (using volume)" : " (usando volumen)")
                  }
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AvailableRates
        language={language}
        rates={filteredRates}
        calculations={calculations}
        insurance={insurance}
        insuranceValue={insuranceValue}
        doorPickupCost={doorPickupCost}
        doorDeliveryCost={doorDeliveryCost}
        operationType={operationType}
      />
    </div>
  )
}

export default AvailableRatesLCL
