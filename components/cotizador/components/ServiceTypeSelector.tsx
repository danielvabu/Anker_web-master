"use client"
import React from "react"
import { Package, Ship, Plane, Truck } from "lucide-react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"

interface ServiceType {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: { en: string; es: string }
  subtitle: { en: string; es: string }
  description: { en: string; es: string }
}

interface ServiceTypeSelectorProps {
  language: "en" | "es"
  activeTab: string
  onTabChange: (tab: string) => void
}

const serviceTypes: ServiceType[] = [
  {
    id: "lcl",
    icon: Package,
    title: { en: "LCL", es: "LCL" },
    subtitle: { en: "Less than Container Load", es: "Carga Consolidada" },
    description: { en: "Perfect for smaller shipments", es: "Perfecto para envíos pequeños" },
  },
  {
    id: "fcl",
    icon: Ship,
    title: { en: "FCL", es: "FCL" },
    subtitle: { en: "Full Container Load", es: "Contenedor Completo" },
    description: { en: "Ideal for large shipments", es: "Ideal para envíos grandes" },
  },
  {
    id: "air",
    icon: Plane,
    title: { en: "AIR", es: "AÉREO" },
    subtitle: { en: "Air Freight", es: "Carga Aérea" },
    description: { en: "Fast delivery worldwide", es: "Entrega rápida mundial" },
  },
  {
    id: "truck",
    icon: Truck,
    title: { en: "TRUCK", es: "TERRESTRE" },
    subtitle: { en: "Ground Transportation", es: "Transporte Terrestre" },
    description: { en: "Regional and domestic", es: "Regional y doméstico" },
  },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export const ServiceTypeSelector: React.FC<ServiceTypeSelectorProps> = ({
  language,
  activeTab,
  onTabChange,
}) => {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <motion.h2 variants={fadeInUp} className="text-xl font-bold mb-6">
        {language === "en" ? "Select Service Type" : "Selecciona el Tipo de Servicio"}
      </motion.h2>

      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
          {serviceTypes.map((service) => (
            <TabsTrigger
              key={service.id}
              value={service.id}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 data-[state=active]:bg-[#1C89BB] data-[state=active]:text-white rounded-md transition-colors duration-150"
            >
              <service.icon className="w-5 h-5 sm:w-6 sm:h-6" />
              <div className="text-center">
                <div className="font-semibold text-sm sm:text-base">{service.title[language]}</div>
                <div className="text-xs opacity-80">{service.subtitle[language]}</div>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {serviceTypes.map((service) => (
          <TabsContent key={service.id} value={service.id} className="mt-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700">
                <CardHeader className="bg-gradient-to-r from-[#0F4B66] to-[#1C89BB] text-white p-4 sm:p-5 rounded-t-lg">
                  <CardTitle className="flex items-center gap-3 text-base sm:text-lg">
                    <service.icon className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                    <div>
                      <span>
                        {service.title[language]} - {service.subtitle[language]}
                      </span>
                      <div className="text-xs sm:text-sm font-normal opacity-90 mt-1">{service.description[language]}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
              </Card>
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  )
}
