"use client"
import React from "react"
import { MapPin } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface RouteInformationProps {
  language: "en" | "es"
  origin: string
  destination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
}

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
}

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
}

export const RouteInformation: React.FC<RouteInformationProps> = ({
  language,
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
}) => {
  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#1C89BB]" />
          {language === "en" ? "Route Information" : "Información de Ruta"}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-5">
        <motion.div variants={slideInLeft}>
          <label htmlFor="origin" className="block text-sm font-medium mb-1.5">
            {language === "en" ? "Place Of Receipt | From" : "Lugar de Recogida | Desde"} *
          </label>
          <div className="relative">
            <Input
              id="origin"
              placeholder={language === "en" ? "Search by Port or Country" : "Buscar por Puerto o País"}
              value={origin}
              onChange={(e) => onOriginChange(e.target.value)}
              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] pl-10 dark:bg-gray-700 dark:text-gray-200"
              required
            />
            <MapPin className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
        </motion.div>

        <motion.div variants={slideInRight}>
          <label htmlFor="destination" className="block text-sm font-medium mb-1.5">
            {language === "en" ? "Place Of Delivery | To" : "Lugar de Entrega | Hasta"} *
          </label>
          <div className="relative">
            <Input
              id="destination"
              placeholder={language === "en" ? "Search by Port or Country" : "Buscar por Puerto o País"}
              value={destination}
              onChange={(e) => onDestinationChange(e.target.value)}
              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] pl-10 dark:bg-gray-700 dark:text-gray-200"
              required
            />
            <MapPin className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
        </motion.div>
      </CardContent>
    </Card>
  )
}
