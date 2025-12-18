"use client"
import React from "react"
import { Truck, DollarSign } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Toggle switch styles
const toggleSwitchStyles = `
  .toggle-switch {
    appearance: none;
    width: 48px;
    height: 24px;
    background-color: #e5e7eb;
    border-radius: 12px;
    position: relative;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .toggle-switch:checked {
    background-color: #1C89BB;
  }
  
  .toggle-switch::before {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: white;
    top: 2px;
    left: 2px;
    transition: transform 0.2s;
  }
  
  .toggle-switch:checked::before {
    transform: translateX(24px);
  }
`

interface ServicesProps {
  language: "en" | "es"
  activeTab?: string // Add activeTab prop to know which service type is active
  doorPickup: boolean
  doorDelivery: boolean
  insurance: boolean
  insuranceValue: string
  showAdditionalServices: boolean
  onDoorPickupChange: (value: boolean) => void
  onDoorDeliveryChange: (value: boolean) => void
  onInsuranceChange: (value: boolean) => void
  onInsuranceValueChange: (value: string) => void
  onToggleAdditionalServices: () => void
  onApplyServices: () => void
}

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
}

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
}

export const Services: React.FC<ServicesProps> = ({
  language,
  activeTab,
  doorPickup,
  doorDelivery,
  insurance,
  insuranceValue,
  showAdditionalServices,
  onDoorPickupChange,
  onDoorDeliveryChange,
  onInsuranceChange,
  onInsuranceValueChange,
  onToggleAdditionalServices,
  onApplyServices,
}) => {
  return (
    <>
      <style jsx>{toggleSwitchStyles}</style>
      <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <CardHeader className="p-4 sm:p-5">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#1C89BB]" />
            {language === "en" ? "Services" : "Servicios"}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-5">
          {/* Only show Door Pickup and Door Delivery options if activeTab is not "truck" */}
          {activeTab !== "truck" && (
            <>
              <motion.div variants={slideInLeft}>
                <Card className="border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start space-x-2 mb-1">
                      <Checkbox
                        id="doorPickupForm"
                        checked={doorPickup}
                        onCheckedChange={onDoorPickupChange}
                        className="mt-1 border-gray-400 data-[state=checked]:bg-[#1C89BB] data-[state=checked]:border-[#1C89BB]"
                      />
                      <label htmlFor="doorPickupForm" className="font-medium text-sm">
                        {language === "en" ? "ADD DOOR PICKUP" : "AGREGAR RECOGIDA A DOMICILIO"}
                      </label>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-6">
                      {language === "en"
                        ? "Streamline the logistics by including Door Pick-Up."
                        : "Optimiza la logística incluyendo recogida a domicilio."}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={slideInRight}>
                <Card className="border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start space-x-2 mb-1">
                      <Checkbox
                        id="doorDeliveryForm"
                        checked={doorDelivery}
                        onCheckedChange={onDoorDeliveryChange}
                        className="mt-1 border-gray-400 data-[state=checked]:bg-[#1C89BB] data-[state=checked]:border-[#1C89BB]"
                      />
                      <label htmlFor="doorDeliveryForm" className="font-medium text-sm">
                        {language === "en" ? "ADD DOOR DELIVERY" : "AGREGAR ENTREGA A DOMICILIO"}
                      </label>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-6">
                      {language === "en"
                        ? "Leverage our network by including Door Delivery."
                        : "Aprovecha nuestra red incluyendo entrega a domicilio."}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </CardContent>

        <CardContent className="pt-0 px-4 sm:px-5 pb-4 sm:pb-5">
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onToggleAdditionalServices}
              className="w-full border-[#1C89BB] text-[#1C89BB] hover:bg-[#1C89BB]/10 dark:hover:bg-[#1C89BB]/20 flex items-center justify-center gap-2 transition-colors"
            >
              {language === "en" ? "Additional Services" : "Servicios Adicionales"}
              <motion.div animate={{ rotate: showAdditionalServices ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.div>
            </Button>

            <motion.div
              initial={false}
              animate={{
                height: showAdditionalServices ? "auto" : 0,
                opacity: showAdditionalServices ? 1 : 0,
                marginTop: showAdditionalServices ? '1rem' : '0px'
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-4">
                {/* PICKUP SERVICES - Only show if not truck */}
                {activeTab !== "truck" && (
                  <div>
                    <h4 className="text-md font-semibold text-orange-500 mb-2">
                      {language === "en" ? "PICKUP SERVICES" : "SERVICIOS DE RECOGIDA"}
                    </h4>
                    <Card className="border-gray-200 dark:border-gray-700 bg-blue-50/50 dark:bg-blue-900/20">
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-medium text-sm mb-0.5">
                              {language === "en" ? "DOOR PICKUP" : "RECOGIDA A DOMICILIO"}
                            </h5>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {language === "en"
                                ? "Streamline logistics with Door Pick-Up."
                                : "Optimiza logística con recogida a domicilio."}
                            </p>
                          </div>
                          <input
                            type="checkbox"
                            id="doorPickupToggle"
                            className="toggle-switch"
                            checked={doorPickup}
                            onChange={(e) => onDoorPickupChange(e.target.checked)}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                <div>
                  <h4 className="text-md font-semibold text-orange-500 mb-2">
                    {language === "en" ? "GENERAL SERVICES" : "SERVICIOS GENERALES"}
                  </h4>
                  <div className="space-y-2.5">
                    <Card className="border-gray-200 dark:border-gray-700 bg-blue-50/50 dark:bg-blue-900/20">
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <h5 className="font-medium text-sm">
                              {language === "en" ? "INSURANCE" : "SEGURO"}
                            </h5>
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button type="button" aria-label={language === "en" ? "Insurance Details" : "Detalles del Seguro"} className="w-4 h-4 bg-[#1C89BB] rounded-full flex items-center justify-center text-white text-[10px] font-bold cursor-help focus:outline-none focus:ring-2 focus:ring-[#1C89BB] focus:ring-offset-1">
                                    i
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent className="max-w-xs bg-white dark:bg-gray-900 p-3 shadow-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300">
                                  <p className="font-bold mb-1">
                                    {language === "en" ? "Insurance Details" : "Detalles del Seguro"}
                                  </p>
                                  <p>
                                    {language === "en"
                                      ? "Cargo Insurance is provided by a third-party partner. Subject to verification of commodity type, goods value, and other details. Policy conditions and exclusions apply. Insurance cost is 0.35% of declared value."
                                      : "El Seguro de Carga es provisto por un tercero. Sujeto a verificación de tipo de mercancía, valor y otros detalles. Aplican condiciones y exclusiones de póliza. El costo del seguro es 0.35% del valor declarado."}
                                  </p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                          <input
                            type="checkbox"
                            id="insuranceToggle"
                            className="toggle-switch"
                            checked={insurance}
                            onChange={(e) => onInsuranceChange(e.target.checked)}
                          />
                        </div>
                        
                        {/* Insurance Value Field */}
                        {insurance && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="pt-3 border-t border-gray-200 dark:border-gray-600"
                          >
                            <label htmlFor="insuranceValue" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                              {language === "en" ? "Cargo Value (USD)" : "Valor de la Carga (USD)"}
                            </label>
                            <div className="relative">
                              <Input
                                id="insuranceValue"
                                type="number"
                                placeholder={language === "en" ? "Enter the value you want to insure" : "Ingrese el valor que desea asegurar"}
                                value={insuranceValue}
                                onChange={(e) => onInsuranceValueChange(e.target.value)}
                                className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] pl-10"
                                min="0"
                                step="0.01"
                              />
                              <DollarSign className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            </div>
                            {insuranceValue && parseFloat(insuranceValue) > 0 && (
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                {language === "en" 
                                  ? `Insurance cost: $${(parseFloat(insuranceValue) * 0.0035).toFixed(2)} USD`
                                  : `Costo del seguro: $${(parseFloat(insuranceValue) * 0.0035).toFixed(2)} USD`
                                }
                              </p>
                            )}
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* DELIVERY SERVICES - Only show if not truck */}
                {activeTab !== "truck" && (
                  <div>
                    <h4 className="text-md font-semibold text-orange-500 mb-2">
                      {language === "en" ? "DELIVERY SERVICES" : "SERVICIOS DE ENTREGA"}
                    </h4>
                    <Card className="border-gray-200 dark:border-gray-700 bg-blue-50/50 dark:bg-blue-900/20">
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-medium text-sm mb-0.5">
                              {language === "en" ? "DOOR DELIVERY" : "ENTREGA A DOMICILIO"}
                            </h5>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {language === "en"
                                ? "Leverage our network with Door Delivery."
                                : "Aprovecha nuestra red con entrega a domicilio."}
                            </p>
                          </div>
                          <input
                            type="checkbox"
                            id="doorDeliveryToggle"
                            className="toggle-switch"
                            checked={doorDelivery}
                            onChange={(e) => onDoorDeliveryChange(e.target.checked)}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                <div className="flex justify-end gap-2 sm:gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onToggleAdditionalServices}
                    className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {language === "en" ? "CANCEL" : "CANCELAR"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={onApplyServices}
                    className="bg-[#1C89BB] text-white hover:bg-opacity-80"
                  >
                    {language === "en" ? "APPLY" : "APLICAR"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
