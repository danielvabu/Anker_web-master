"use client"
import React, { useState, useEffect, useRef } from "react"
import { X, Plus, Trash2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface HSCode {
  id: string
  code: string
}

interface HazardousMaterial {
  id: string
  details: string
}

interface PackageDetailsData {
  marksAndNumbers: string
  descriptionOfGoods: string
  hsCodes: HSCode[]
  hazardousMaterials: HazardousMaterial[]
}

interface PackageDetailsModalProps {
  language: "en" | "es"
  isOpen: boolean
  onClose: () => void
  onSave: (data: PackageDetailsData) => void
  initialData?: PackageDetailsData
  focusOnHazardous?: boolean
}

export const PackageDetailsModal: React.FC<PackageDetailsModalProps> = ({
  language,
  isOpen,
  onClose,
  onSave,
  initialData,
  focusOnHazardous = false
}) => {
  const [formData, setFormData] = useState<PackageDetailsData>(
    initialData || {
      marksAndNumbers: "",
      descriptionOfGoods: "",
      hsCodes: [{ id: "1", code: "" }],
      hazardousMaterials: [{ id: "1", details: "" }]
    }
  )

  const hazardousRef = useRef<HTMLDivElement>(null)

  // Effect to scroll to hazardous materials section when modal opens with focus
  useEffect(() => {
    if (isOpen && focusOnHazardous && hazardousRef.current) {
      // Add a small delay to ensure the modal is fully rendered
      setTimeout(() => {
        hazardousRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        })
      }, 300)
    }
  }, [isOpen, focusOnHazardous])

  const translations = {
    en: {
      title: "Package Details",
      marksAndNumbers: "Marks and Numbers",
      marksPlaceholder: "Enter your Marks and Numbers here",
      descriptionOfGoods: "Description of Goods",
      descriptionPlaceholder: "Enter your Description of Goods here",
      hsCode: "HS | NCM",
      hsPlaceholder: "Enter your HS | NCM Numbers here",
      addHsCode: "ADD ANOTHER HS/NCM",
      hazardousMaterial: "Hazardous Material",
      hazardousPlaceholder: "Enter by UN Number, Class or Technical Name",
      addHazardous: "ADD ANOTHER HAZARDOUS MATERIAL",
      save: "Save Details",
      cancel: "Cancel"
    },
    es: {
      title: "Detalles del Paquete",
      marksAndNumbers: "Marcas y Números",
      marksPlaceholder: "Ingrese sus Marcas y Números aquí",
      descriptionOfGoods: "Descripción de Mercancías",
      descriptionPlaceholder: "Ingrese su Descripción de Mercancías aquí",
      hsCode: "HS | NCM",
      hsPlaceholder: "Ingrese sus Números HS | NCM aquí",
      addHsCode: "AGREGAR OTRO HS/NCM",
      hazardousMaterial: "Material Peligroso",
      hazardousPlaceholder: "Ingrese por Número UN, Clase o Nombre Técnico",
      addHazardous: "AGREGAR OTRO MATERIAL PELIGROSO",
      save: "Guardar Detalles",
      cancel: "Cancelar"
    }
  }

  const T = translations[language]

  const handleInputChange = (field: keyof PackageDetailsData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleHsCodeChange = (id: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      hsCodes: prev.hsCodes.map(hs => hs.id === id ? { ...hs, code: value } : hs)
    }))
  }

  const addHsCode = () => {
    const newHsCode: HSCode = {
      id: Date.now().toString(),
      code: ""
    }
    setFormData(prev => ({
      ...prev,
      hsCodes: [...prev.hsCodes, newHsCode]
    }))
  }

  const removeHsCode = (id: string) => {
    if (formData.hsCodes.length > 1) {
      setFormData(prev => ({
        ...prev,
        hsCodes: prev.hsCodes.filter(hs => hs.id !== id)
      }))
    }
  }

  const handleHazardousChange = (id: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      hazardousMaterials: prev.hazardousMaterials.map(hm => hm.id === id ? { ...hm, details: value } : hm)
    }))
  }

  const addHazardousMaterial = () => {
    const newHazardous: HazardousMaterial = {
      id: Date.now().toString(),
      details: ""
    }
    setFormData(prev => ({
      ...prev,
      hazardousMaterials: [...prev.hazardousMaterials, newHazardous]
    }))
  }

  const removeHazardousMaterial = (id: string) => {
    if (formData.hazardousMaterials.length > 1) {
      setFormData(prev => ({
        ...prev,
        hazardousMaterials: prev.hazardousMaterials.filter(hm => hm.id !== id)
      }))
    }
  }

  const handleSave = () => {
    onSave(formData)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{T.title}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Marks and Numbers */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {T.marksAndNumbers}
            </label>
            <Textarea
              placeholder={T.marksPlaceholder}
              value={formData.marksAndNumbers}
              onChange={(e) => handleInputChange("marksAndNumbers", e.target.value)}
              className="min-h-[100px] border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200"
            />
          </div>

          {/* Description of Goods */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {T.descriptionOfGoods}
            </label>
            <Textarea
              placeholder={T.descriptionPlaceholder}
              value={formData.descriptionOfGoods}
              onChange={(e) => handleInputChange("descriptionOfGoods", e.target.value)}
              className="min-h-[100px] border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200"
            />
          </div>

          {/* HS | NCM Codes */}
          <Card className="border-green-200 bg-green-50/50 dark:border-green-900/40 dark:bg-gray-800/60">
            <CardHeader className="pb-4">
              <CardTitle className="text-md text-[#0F4B66] dark:text-green-300 flex items-center gap-2">
                {T.hsCode}
                <span className="text-xs bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full text-green-600 dark:text-green-400">
                  {formData.hsCodes.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence>
                {formData.hsCodes.map((hsCode, index) => (
                  <motion.div
                    key={hsCode.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-3 items-end"
                  >
                    <div className="flex-1">
                      <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                        {T.hsCode} {index + 1}
                      </label>
                      <Input
                        placeholder={T.hsPlaceholder}
                        value={hsCode.code}
                        onChange={(e) => handleHsCodeChange(hsCode.id, e.target.value)}
                        className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200"
                      />
                    </div>
                    {formData.hsCodes.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeHsCode(hsCode.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              <Button
                type="button"
                variant="outline"
                onClick={addHsCode}
                className="w-full text-green-600 border-green-600 hover:bg-green-50 dark:text-green-400 dark:border-green-500 dark:hover:bg-green-900/20"
              >
                <Plus className="w-4 h-4 mr-2" />
                {T.addHsCode}
              </Button>
            </CardContent>
          </Card>

          {/* Hazardous Materials */}
          <Card 
            ref={hazardousRef}
            className={`border-red-200 bg-red-50/50 dark:border-red-900/40 dark:bg-gray-800/60 ${
              focusOnHazardous ? 'ring-2 ring-red-400 ring-opacity-75' : ''
            }`}
          >
            <CardHeader className="pb-4">
              <CardTitle className="text-md text-[#0F4B66] dark:text-red-300 flex items-center gap-2">
                {T.hazardousMaterial}
                <span className="text-xs bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded-full text-red-600 dark:text-red-400">
                  {formData.hazardousMaterials.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence>
                {formData.hazardousMaterials.map((hazardous, index) => (
                  <motion.div
                    key={hazardous.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-3 items-end"
                  >
                    <div className="flex-1">
                      <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                        {T.hazardousMaterial} {index + 1}
                      </label>
                      <Input
                        placeholder={T.hazardousPlaceholder}
                        value={hazardous.details}
                        onChange={(e) => handleHazardousChange(hazardous.id, e.target.value)}
                        className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200"
                      />
                    </div>
                    {formData.hazardousMaterials.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeHazardousMaterial(hazardous.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              <Button
                type="button"
                variant="outline"
                onClick={addHazardousMaterial}
                className="w-full text-red-600 border-red-600 hover:bg-red-50 dark:text-red-400 dark:border-red-500 dark:hover:bg-red-900/20"
              >
                <Plus className="w-4 h-4 mr-2" />
                {T.addHazardous}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6 flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            {T.cancel}
          </Button>
          <Button
            onClick={handleSave}
            className="bg-[#1C89BB] text-white hover:bg-[#0F4B66] transition-colors"
          >
            {T.save}
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
