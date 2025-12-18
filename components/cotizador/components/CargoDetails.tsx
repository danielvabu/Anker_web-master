"use client"
import React, { useState, useEffect, useRef } from "react"
import { Package, FileText, Plus, Trash2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ReeferSettings } from "./ReeferSettings"
import { PackageDetailsModal } from "./PackageDetailsModal"

interface CommodityGroup {
  value: string
  label: { en: string; es: string }
}

interface AirPackage {
  id: string
  length: string
  width: string
  height: string
  weight: string
  dimensionUnit?: string // cm or inches
  nonStackable?: boolean // for height restrictions
}

interface PackageDetailsData {
  marksAndNumbers: string
  descriptionOfGoods: string
  hsCodes: { id: string; code: string }[]
  hazardousMaterials: { id: string; details: string }[]
}

interface CargoDetailsProps {
  language: "en" | "es"
  serviceType?: string
  totalPieces: string
  totalWeight: string
  totalVolume: string
  commodityGroup: string
  description: string
  temperatureControl: boolean
  dangerousCargo: boolean
  // Air freight specific fields - now using array for multiple packages
  airPackages?: AirPackage[]
  // Package details data
  packageDetails?: PackageDetailsData
  onTotalPiecesChange: (value: string) => void
  onTotalWeightChange: (value: string) => void
  onTotalVolumeChange: (value: string) => void
  onCommodityGroupChange: (value: string) => void
  onDescriptionChange: (value: string) => void
  onTemperatureControlChange: (value: boolean) => void
  onDangerousCargoChange: (value: boolean) => void
  // Air freight specific handlers
  onAirPackagesChange?: (packages: AirPackage[]) => void
  // Package details handler
  onPackageDetailsChange?: (details: PackageDetailsData) => void
}

const commodityGroups: CommodityGroup[] = [
  { value: "general", label: { en: "General Cargo", es: "Carga General" } },  
  { value: "perishable", label: { en: "Perishable", es: "Perecederos" } },
  { value: "fragile", label: { en: "Fragile", es: "Frágil" } },
  { value: "electronics", label: { en: "Electronics", es: "Electrónicos" } },
  { value: "textiles", label: { en: "Textiles", es: "Textiles" } },
  { value: "machinery", label: { en: "Machinery", es: "Maquinaria" } },
  { value: "roses", label: { en: "Roses", es: "Rosas" } },
]

export const CargoDetails: React.FC<CargoDetailsProps> = ({
  language,
  serviceType,
  totalPieces,
  totalWeight,
  totalVolume,
  commodityGroup,
  description,
  temperatureControl,
  dangerousCargo,
  airPackages = [],
  packageDetails,
  onTotalPiecesChange,
  onTotalWeightChange,
  onTotalVolumeChange,
  onCommodityGroupChange,
  onDescriptionChange,
  onTemperatureControlChange,
  onDangerousCargoChange,
  onAirPackagesChange,
  onPackageDetailsChange,
}) => {
  const [packages, setPackages] = useState<AirPackage[]>(() => {
    // Initialize with props or default package
    return airPackages.length > 0 
      ? airPackages 
      : [{ id: "1", length: "", width: "", height: "", weight: "", dimensionUnit: "cm", nonStackable: false }]
  })
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false)
  const [openWithHazardousFocus, setOpenWithHazardousFocus] = useState(false)
  
  // Keep track of previous service type to detect changes
  const prevServiceTypeRef = useRef<string | undefined>(serviceType)

  // Use refs to store the latest callback functions to avoid dependency issues
  const onTotalWeightChangeRef = useRef(onTotalWeightChange)
  const onTotalVolumeChangeRef = useRef(onTotalVolumeChange)
  const onTotalPiecesChangeRef = useRef(onTotalPiecesChange)

  // Update refs when props change
  useEffect(() => {
    onTotalWeightChangeRef.current = onTotalWeightChange
    onTotalVolumeChangeRef.current = onTotalVolumeChange
    onTotalPiecesChangeRef.current = onTotalPiecesChange
  }, [onTotalWeightChange, onTotalVolumeChange, onTotalPiecesChange])

  // Calculate total weight from all packages
  const calculateTotalWeight = (packages: AirPackage[]) => {
    return packages.reduce((total, pkg) => {
      const weight = parseFloat(pkg.weight) || 0
      return total + weight
    }, 0).toString()
  }

  // Calculate total volume from all packages (L × W × H in cubic meters)
  const calculateTotalVolume = (packages: AirPackage[]) => {
    return packages.reduce((total, pkg) => {
      const length = parseFloat(pkg.length) || 0
      const width = parseFloat(pkg.width) || 0
      const height = parseFloat(pkg.height) || 0
      
      // Calculate volume in cubic meters
      let volumeInM3 = 0
      if (length > 0 && width > 0 && height > 0) {
        if (pkg.dimensionUnit === "cm") {
          // Convert from cubic cm to cubic meters
          volumeInM3 = (length * width * height) / 1000000
        } else {
          // Assuming inches, convert to cubic meters
          volumeInM3 = (length * width * height) / 61023.7
        }
      }
      
      return total + volumeInM3
    }, 0).toFixed(3)
  }

  // Calculate and update totals when packages change
  useEffect(() => {
    // Update total pieces whenever packages array changes
    onTotalPiecesChangeRef.current(packages.length.toString())

    if (serviceType === "air" || serviceType === "lcl") {
      const newTotalWeight = calculateTotalWeight(packages)
      const newTotalVolume = calculateTotalVolume(packages)
      
      // Only update if we actually have meaningful data
      if (packages.some(pkg => pkg.length || pkg.width || pkg.height || pkg.weight)) {
        onTotalWeightChangeRef.current(newTotalWeight)
        onTotalVolumeChangeRef.current(newTotalVolume)
      }
    }
  }, [packages, serviceType])

  // Sync with parent airPackages prop only when it changes externally
  useEffect(() => {
    if (airPackages && airPackages.length > 0) {
      const currentPackagesStr = packages.map(p => `${p.id}-${p.length}-${p.width}-${p.height}-${p.weight}`).join('|')
      const newPackagesStr = airPackages.map(p => `${p.id}-${p.length}-${p.width}-${p.height}-${p.weight}`).join('|')
      
      if (currentPackagesStr !== newPackagesStr) {
        setPackages(airPackages)
      }
    }
  }, [airPackages, packages])

  // Clear package data when switching between LCL and AIR services
  useEffect(() => {
    const prevServiceType = prevServiceTypeRef.current
    
    // Only clear data if we're switching between air/lcl services
    if (
      (serviceType === "air" || serviceType === "lcl") && 
      prevServiceType && 
      prevServiceType !== serviceType &&
      (prevServiceType === "air" || prevServiceType === "lcl")
    ) {
      // Reset packages to default empty state when service type changes
      const defaultPackage: AirPackage = {
        id: "1",
        length: "",
        width: "",
        height: "",
        weight: "",
        dimensionUnit: "cm",
        nonStackable: false
      }
      
      setPackages([defaultPackage])
      onAirPackagesChange?.([defaultPackage])
      
      // Also clear the calculated totals
      onTotalWeightChangeRef.current("")
      onTotalVolumeChangeRef.current("")
    }
    
    // Update the ref with current service type
    prevServiceTypeRef.current = serviceType
  }, [serviceType, onAirPackagesChange]) // This will trigger when serviceType changes

  const handlePackageChange = (id: string, field: keyof Omit<AirPackage, 'id'>, value: string) => {
    const updatedPackages = packages.map(pkg =>
      pkg.id === id ? { ...pkg, [field]: value } : pkg
    )
    setPackages(updatedPackages)
    onAirPackagesChange?.(updatedPackages)
  }

  // Check if package dimensions exceed maximum limits
  const checkDimensionLimits = (pkg: AirPackage) => {
    const length = parseFloat(pkg.length) || 0
    const width = parseFloat(pkg.width) || 0
    const height = parseFloat(pkg.height) || 0
    
    // Convert to meters if dimensions are in cm
    const lengthInMeters = pkg.dimensionUnit === "cm" ? length / 100 : length * 0.3048 // inches to meters
    const widthInMeters = pkg.dimensionUnit === "cm" ? width / 100 : width * 0.3048
    const heightInMeters = pkg.dimensionUnit === "cm" ? height / 100 : height * 0.3048
    
    // Maximum limits in meters
    const maxLength = 12.192 // 40 feet
    const maxWidth = 2.438   // 8 feet
    const maxHeight = 2.896  // 9 feet 6 inches
    
    return lengthInMeters > maxLength || widthInMeters > maxWidth || heightInMeters > maxHeight
  }

  const handleNonStackableToggle = (id: string, checked: boolean) => {
    const heightLimit = serviceType === "lcl" ? "250" : "160" // LCL: 250cm, Air: 160cm
    
    const updatedPackages = packages.map(pkg =>
      pkg.id === id 
        ? { 
            ...pkg, 
            nonStackable: checked,
            height: checked ? heightLimit : pkg.height
          } 
        : pkg
    )
    setPackages(updatedPackages)
    onAirPackagesChange?.(updatedPackages)
  }

  const addPackage = () => {
    const newPackage: AirPackage = {
      id: Date.now().toString(),
      length: "",
      width: "",
      height: "",
      weight: "",
      dimensionUnit: "cm",
      nonStackable: false
    }
    const updatedPackages = [...packages, newPackage]
    setPackages(updatedPackages)
    onAirPackagesChange?.(updatedPackages)
  }

  const removePackage = (id: string) => {
    if (packages.length > 1) {
      const updatedPackages = packages.filter(pkg => pkg.id !== id)
      setPackages(updatedPackages)
      onAirPackagesChange?.(updatedPackages)
    }
  }

  const handlePackageDetailsModal = () => {
    setIsPackageModalOpen(true)
    setOpenWithHazardousFocus(false)
  }

  const handleDangerousCargoChange = (checked: boolean) => {
    onDangerousCargoChange(checked)
    
    // If dangerous cargo is selected, open package details modal with hazardous material focus
    if (checked) {
      setOpenWithHazardousFocus(true)
      setIsPackageModalOpen(true)
    }
  }

  const handlePackageDetailsSave = (details: PackageDetailsData) => {
    onPackageDetailsChange?.(details)
  }
  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Package className="w-5 h-5 text-[#1C89BB]" />
          {language === "en" ? "CARGO DETAILS" : "DETALLES DE LA CARGA"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Total Pieces - Only show for Air and LCL */}
          {(serviceType === "air" || serviceType === "lcl") && (
            <div>
              <label htmlFor="totalPieces" className="block text-sm font-medium mb-1.5">
                {language === "en" ? "Total Pieces" : "Total Piezas"}
              </label>
              <Input
                id="totalPieces"
                type="number"
                placeholder="--"
                value={totalPieces}
                readOnly
                className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-600 dark:text-gray-200 bg-gray-50"
                min="0"
              />
            </div>
          )}

          {/* Total Weight - Show for Air and LCL (calculated), for FCL (manual input) */}
          <div>
            <label htmlFor="totalWeight" className="block text-sm font-medium mb-1.5">
              {serviceType === "fcl" 
                ? (language === "en" ? "Total Weight" : "Peso Total") + " *"
                : (language === "en" ? "Total Weight (calculated)" : "Peso Total (calculado)") + " *"
              }
            </label>
            <div className="flex">
              <Input
                id="totalWeight"
                type="number"
                placeholder={serviceType === "fcl" ? (language === "en" ? "Enter weight" : "Ingresar peso") : "--"}
                value={totalWeight}
                onChange={serviceType === "fcl" ? (e) => onTotalWeightChange(e.target.value) : undefined}
                readOnly={serviceType !== "fcl"}
                className={`border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-700 dark:text-gray-200 ${
                  serviceType === "fcl" ? "" : "bg-gray-50 dark:bg-gray-600"
                }`}
                required
                min="0"
                step="any"
              />
              <Select defaultValue="KGS">
                <SelectTrigger className="w-auto sm:w-20 border-gray-300 dark:border-gray-600 rounded-l-none border-l-0 dark:bg-gray-700 dark:text-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:text-gray-200">
                  <SelectItem value="KGS" className="dark:focus:bg-gray-700">KGS</SelectItem>
                  <SelectItem value="LBS" className="dark:focus:bg-gray-700">LBS</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Weight warning for LCL and FCL services when exceeding 20,000 kg */}
            {(serviceType === "lcl" || serviceType === "fcl") && parseFloat(totalWeight) > 20000 && (
              <div className="mt-2 p-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md">
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 dark:text-amber-400 text-sm">⚠️</span>
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    {language === "en" 
                      ? "Weight exceeds 20 tons. Additional surcharges may apply."
                      : "El peso excede 20 toneladas. Pueden aplicar sobrecostos adicionales."}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Total Volume - Show for Air and LCL (calculated), hide for FCL */}
          {(serviceType === "air" || serviceType === "lcl") && (
            <div>
              <label htmlFor="totalVolume" className="block text-sm font-medium mb-1.5">
                {language === "en" ? "Total Volume (calculated)" : "Volumen Total (calculado)"} *
              </label>
              <div className="flex">
                <Input
                  id="totalVolume"
                  type="number"
                  placeholder="--"
                  value={totalVolume}
                  readOnly
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-600 dark:text-gray-200 bg-gray-50"
                  required
                  min="0"
                  step="any"
                />
                <Select defaultValue="CBM">
                  <SelectTrigger className="w-auto sm:w-20 border-gray-300 dark:border-gray-600 rounded-l-none border-l-0 dark:bg-gray-700 dark:text-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:text-gray-200">
                    <SelectItem value="CBM" className="dark:focus:bg-gray-700">CBM</SelectItem>
                    <SelectItem value="CFT" className="dark:focus:bg-gray-700">CFT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <div className="lg:col-span-1 xl:col-span-1">
            <label htmlFor="commodityGroup" className="block text-sm font-medium mb-1.5">
              {language === "en" ? "Commodity Group" : "Grupo de Mercancía"} *
            </label>
            <Select
              value={commodityGroup}
              onValueChange={onCommodityGroupChange}
              name="commodityGroup"
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] w-full dark:bg-gray-700 dark:text-gray-200">
                <SelectValue placeholder={language === "en" ? "Select..." : "Seleccionar..."} />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-800 dark:text-gray-200">
                {commodityGroups.map((group) => (
                  <SelectItem key={group.value} value={group.value} className="dark:focus:bg-gray-700">
                    {group.label[language]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end md:col-span-2 lg:col-span-1 xl:col-span-1">
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#1C89BB] text-[#1C89BB] hover:bg-[#1C89BB]/10 dark:hover:bg-[#1C89BB]/20 transition-colors"
              onClick={handlePackageDetailsModal}
            >
              <FileText className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">{language === "en" ? "PACKAGE DETAILS" : "DETALLES PAQUETE"}</span>
            </Button>
          </div>
        </div>

        {/* Air Freight & LCL - Dimensions & Weight per package */}
        {(serviceType === "air" || serviceType === "lcl") && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-gray-800/60">
              <CardHeader className="p-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-[#1C89BB] dark:text-blue-300 flex items-center gap-2">
                    {language === "en" ? "Dimensions & Weight (per package)" : "Dimensiones y Peso (por paquete)"}
                    <span className="text-xs bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full text-blue-600 dark:text-blue-400">
                      {packages.length}
                    </span>
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <AnimatePresence>
                  {packages.map((pkg, index) => (
                    <motion.div
                      key={pkg.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {language === "en" ? `Package ${index + 1}` : `Paquete ${index + 1}`}
                        </h4>
                        <div className="flex items-center gap-2">
                          {/* Non-stackable button for LCL and Air services */}
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`nonStackable-${pkg.id}`}
                              checked={pkg.nonStackable || false}
                              onCheckedChange={(checked) => handleNonStackableToggle(pkg.id, checked as boolean)}
                              className="border-gray-400 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 h-4 w-4"
                            />
                            <label htmlFor={`nonStackable-${pkg.id}`} className="text-xs font-medium text-orange-600 dark:text-orange-400">
                              {language === "en" ? "Non-stackable" : "No apilable"}
                            </label>
                          </div>
                          {packages.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removePackage(pkg.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      {/* Dimension limits alert */}
                      {checkDimensionLimits(pkg) && (
                        <div className="mb-3 p-2 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-md">
                          <div className="flex items-start gap-2">
                            <span className="text-orange-600 dark:text-orange-400 text-sm">⚠️</span>
                            <p className="text-xs text-orange-700 dark:text-orange-300">
                              {language === "en" 
                                ? "Dimensions exceed standard limits. An advisor will contact you for validation."
                                : "Las dimensiones exceden los límites estándar. Un asesor se contactará con usted para validar."}
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {/* Length */}
                        <div>
                          <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                            {language === "en" ? "Length" : "Largo"}
                          </label>
                          <div className="flex">
                            <Input
                              type="number"
                              placeholder="--"
                              value={pkg.length}
                              onChange={(e) => handlePackageChange(pkg.id, "length", e.target.value)}
                              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-600 dark:text-gray-200"
                              min="0"
                              step="any"
                            />
                            <Select 
                              value={pkg.dimensionUnit || "cm"} 
                              onValueChange={(value) => handlePackageChange(pkg.id, "dimensionUnit", value)}
                            >
                              <SelectTrigger className="w-16 border-gray-300 dark:border-gray-600 rounded-l-none border-l-0 dark:bg-gray-600 dark:text-gray-200">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="dark:bg-gray-800 dark:text-gray-200">
                                <SelectItem value="cm" className="dark:focus:bg-gray-700">cm</SelectItem>
                                <SelectItem value="in" className="dark:focus:bg-gray-700">in</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Width */}
                        <div>
                          <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                            {language === "en" ? "Width" : "Ancho"}
                          </label>
                          <div className="flex">
                            <Input
                              type="number"
                              placeholder="--"
                              value={pkg.width}
                              onChange={(e) => handlePackageChange(pkg.id, "width", e.target.value)}
                              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-600 dark:text-gray-200"
                              min="0"
                              step="any"
                            />
                            <div className="px-3 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 border-l-0 rounded-r-md text-sm text-gray-600 dark:text-gray-300 flex items-center min-w-[40px] justify-center">
                              {pkg.dimensionUnit || "cm"}
                            </div>
                          </div>
                        </div>

                        {/* Height */}
                        <div>
                          <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                            {language === "en" ? "Height" : "Alto"}
                            {pkg.nonStackable && (
                              <span className="ml-2 text-xs text-orange-600 dark:text-orange-400">
                                ({language === "en" ? "Limited" : "Limitado"}: {serviceType === "lcl" ? "250" : "160"}cm)
                              </span>
                            )}
                          </label>
                          <div className="flex">
                            <Input
                              type="number"
                              placeholder="--"
                              value={pkg.height}
                              onChange={(e) => handlePackageChange(pkg.id, "height", e.target.value)}
                              disabled={pkg.nonStackable}
                              className={`border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-600 dark:text-gray-200 ${
                                pkg.nonStackable ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300' : ''
                              }`}
                              min="0"
                              step="any"
                            />
                            <div className="px-3 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 border-l-0 rounded-r-md text-sm text-gray-600 dark:text-gray-300 flex items-center min-w-[40px] justify-center">
                              {pkg.dimensionUnit || "cm"}
                            </div>
                          </div>
                        </div>

                        {/* Weight per package */}
                        <div>
                          <label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                            {language === "en" ? "Weight" : "Peso"}
                          </label>
                          <div className="flex">
                            <Input
                              type="number"
                              placeholder="--"
                              value={pkg.weight}
                              onChange={(e) => handlePackageChange(pkg.id, "weight", e.target.value)}
                              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] rounded-r-none dark:bg-gray-600 dark:text-gray-200"
                              min="0"
                              step="any"
                            />
                            <div className="px-3 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 border-l-0 rounded-r-md text-sm text-gray-600 dark:text-gray-300 flex items-center">
                              kg
                            </div>
                          </div>
                        </div>

                        {/* Unit Sync Info */}
                        <div className="flex items-end">
                          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                            <p className="mb-1">{language === "en" ? "Dimensions in:" : "Dimensiones en:"}</p>
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 rounded text-blue-600 dark:text-blue-400 font-medium">
                              {pkg.dimensionUnit === "cm" 
                                ? (language === "en" ? "Centimeters" : "Centímetros")
                                : (language === "en" ? "Inches" : "Pulgadas")
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <Button
                  type="button"
                  variant="outline"
                  onClick={addPackage}
                  className="w-full text-[#1C89BB] border-[#1C89BB] hover:bg-[#1C89BB]/10 dark:text-blue-400 dark:border-blue-500 dark:hover:bg-blue-900/20"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {language === "en" ? "Add Another Package" : "Agregar Otro Paquete"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1.5">
            {language === "en" ? "Description Of Goods" : "Descripción de Mercancías"}
          </label>
          <Textarea
            id="description"
            placeholder={language === "en" ? "Enter description (e.g., electronics, textiles)" : "Ingresa descripción (ej: electrónicos, textiles)"}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] min-h-[80px] sm:min-h-[100px] dark:bg-gray-700 dark:text-gray-200"
          />
        </div>

        {/* Special Cargo Requirements */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="temperatureControl"
              checked={temperatureControl}
              onCheckedChange={onTemperatureControlChange}
              className="border-gray-400 data-[state=checked]:bg-[#1C89BB] data-[state=checked]:border-[#1C89BB] h-6 w-6"
            />
            <label htmlFor="temperatureControl" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {language === "en" ? "This cargo requires temperature control" : "Esta carga requiere control de temperatura"}
            </label>
          </div>
          
          <div className="flex items-center space-x-3">
            <Checkbox
              id="dangerousCargo"
              checked={dangerousCargo}
              onCheckedChange={handleDangerousCargoChange}
              className="border-gray-400 data-[state=checked]:bg-[#1C89BB] data-[state=checked]:border-[#1C89BB] h-6 w-6"
            />
            <label htmlFor="dangerousCargo" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {language === "en" ? "This cargo is considered dangerous" : "Esta carga es considerada peligrosa"}
            </label>
          </div>
        </div>

        {/* Temperature control notice */}
        {temperatureControl && (
          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md">
            <div className="flex items-start gap-2">
              <span className="text-amber-600 dark:text-amber-400 text-sm">🌡️</span>
              <p className="text-xs text-amber-700 dark:text-amber-300">
                {language === "en" 
                  ? "A commercial agent will contact you to evaluate the temperature control costs and requirements."
                  : "Un agente comercial se comunicará contigo para evaluar los costos y requisitos del control de temperatura."}
              </p>
            </div>
          </div>
        )}
        
        {/* Reefer Settings - conditionally rendered */}
        <motion.div
          initial={false}
          animate={{
            height: temperatureControl ? "auto" : 0,
            opacity: temperatureControl ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          {temperatureControl && <ReeferSettings language={language} serviceType={serviceType} />}
        </motion.div>
      </CardContent>

      {/* Package Details Modal */}
      <PackageDetailsModal
        language={language}
        isOpen={isPackageModalOpen}
        onClose={() => {
          setIsPackageModalOpen(false)
          setOpenWithHazardousFocus(false)
        }}
        onSave={handlePackageDetailsSave}
        initialData={packageDetails}
        focusOnHazardous={openWithHazardousFocus}
      />
    </Card>
  )
}
