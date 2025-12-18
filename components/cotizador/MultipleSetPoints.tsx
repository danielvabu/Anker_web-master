"use client"
import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Trash2, Plus } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface SetPoint {
  id: string
  temperature: string
  daysAfterGateIn: string
}

interface MultipleSetPointsProps {
  language: "en" | "es"
  onSetPointsChange?: (setPoints: SetPoint[]) => void
}

export const MultipleSetPoints: React.FC<MultipleSetPointsProps> = ({ 
  language, 
  onSetPointsChange 
}) => {
  const [setPoints, setSetPoints] = useState<SetPoint[]>([
    { id: "1", temperature: "", daysAfterGateIn: "" }
  ])

  const translations = {
    en: {
      title: "Multiple Set Points",
      temperature: "Temperature",
      daysAfterGateIn: "Days after gate-in",
      addSetPoint: "Add another setpoint",
      removeSetPoint: "Remove setpoint"
    },
    es: {
      title: "Múltiples Puntos de Consigna",
      temperature: "Temperatura",
      daysAfterGateIn: "Días después de gate-in",
      addSetPoint: "Agregar otro punto",
      removeSetPoint: "Eliminar punto"
    }
  }

  const T = translations[language]

  const handleSetPointChange = (id: string, field: keyof Omit<SetPoint, 'id'>, value: string) => {
    const updatedSetPoints = setPoints.map(point =>
      point.id === id ? { ...point, [field]: value } : point
    )
    setSetPoints(updatedSetPoints)
    onSetPointsChange?.(updatedSetPoints)
  }

  const addSetPoint = () => {
    const newSetPoint: SetPoint = {
      id: Date.now().toString(),
      temperature: "",
      daysAfterGateIn: ""
    }
    const updatedSetPoints = [...setPoints, newSetPoint]
    setSetPoints(updatedSetPoints)
    onSetPointsChange?.(updatedSetPoints)
  }

  const removeSetPoint = (id: string) => {
    if (setPoints.length > 1) {
      const updatedSetPoints = setPoints.filter(point => point.id !== id)
      setSetPoints(updatedSetPoints)
      onSetPointsChange?.(updatedSetPoints)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="mt-4"
    >
      <Card className="border-orange-200 bg-orange-50/50 dark:border-orange-900/40 dark:bg-gray-800/60">
        <CardHeader className="pb-4">
          <CardTitle className="text-md text-[#0F4B66] dark:text-orange-300 flex items-center gap-2">
            {T.title}
            <span className="text-xs bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded-full text-orange-600 dark:text-orange-400">
              {setPoints.length}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <AnimatePresence>
            {setPoints.map((setPoint) => (
              <motion.div
                key={setPoint.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
              >
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    {T.temperature}
                  </label>
                  <div className="relative">
                    <Input
                      type="number"
                      placeholder="-28"
                      value={setPoint.temperature}
                      onChange={(e) => handleSetPointChange(setPoint.id, "temperature", e.target.value)}
                      className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-600 dark:text-gray-200 pr-8"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">°C</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    {T.daysAfterGateIn}
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={setPoint.daysAfterGateIn}
                    onChange={(e) => handleSetPointChange(setPoint.id, "daysAfterGateIn", e.target.value)}
                    className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-600 dark:text-gray-200"
                  />
                </div>

                <div className="flex justify-end">
                  {setPoints.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeSetPoint(setPoint.id)}
                      className="text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-700 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Button
            type="button"
            variant="outline"
            onClick={addSetPoint}
            className="w-full text-[#1C89BB] border-[#1C89BB] hover:bg-[#1C89BB]/10 dark:text-blue-400 dark:border-blue-500 dark:hover:bg-blue-900/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            {T.addSetPoint}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
