"use client"
import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect, useMemo } from "react"
import { Montserrat } from "next/font/google"
import { Toaster, toast } from "sonner"

// Import components
import { PageHeader } from "./components/PageHeader"
import { ServiceTypeSelector } from "./components/ServiceTypeSelector"
import { ContactInformation } from "./components/ContactInformation"
import { Services } from "./components/Services"
import { CargoDetails } from "./components/CargoDetails"
import { FCLCalculator } from "./components/FCLCalculator"
import { LCLCalculator } from "./components/LCLCalculator"
import { AirCalculator } from "./components/AirCalculator"
import AvailableRatesLCL from "./components/AvailableRatesLCL"
import AvailableRatesFCL from "./components/AvailableRatesFCL"
import AvailableRatesAir from "./components/AvailableRatesAir"
import AvailableRatesTruck from "./components/AvailableRatesTruck"
import { TruckCalculator } from "./components/TruckCalculator"
import { SubmitSection } from "./components/SubmitSection"

// Import utility functions for door cost calculations
import { getFilteredTruckRates, getTotalCostForTruck } from "./components/TruckCalculator"

// Define the truck data interface
interface TruckData {
  origin: string
  destination: string
  cargoWeight: string
  vehicleType: string
  pickupAddress?: string
  deliveryAddress?: string
}

// Helper functions for door service cost calculations
const getDoorPickupCost = (doorPickupData: TruckData, insurance: boolean, insuranceValue: string) => {
  if (!doorPickupData.origin || !doorPickupData.destination || !doorPickupData.cargoWeight) {
    return 0
  }
  
  const filteredRates = getFilteredTruckRates(
    doorPickupData.origin,
    doorPickupData.destination,
    doorPickupData.cargoWeight,
    doorPickupData.vehicleType
  )
  
  if (filteredRates.length === 0) return 0
  
  // Get the best (lowest cost) rate
  const bestRate = filteredRates[0]
  return getTotalCostForTruck(bestRate.price, insurance, insuranceValue)
}

const getDoorDeliveryCost = (doorDeliveryData: TruckData, insurance: boolean, insuranceValue: string) => {
  if (!doorDeliveryData.origin || !doorDeliveryData.destination || !doorDeliveryData.cargoWeight) {
    return 0
  }
  
  const filteredRates = getFilteredTruckRates(
    doorDeliveryData.origin,
    doorDeliveryData.destination,
    doorDeliveryData.cargoWeight,
    doorDeliveryData.vehicleType
  )
  
  if (filteredRates.length === 0) return 0
  
  // Get the best (lowest cost) rate
  const bestRate = filteredRates[0]
  return getTotalCostForTruck(bestRate.price, insurance, insuranceValue)
}

// Import types
interface AirPackage {
  id: string
  length: string
  width: string
  height: string
  weight: string
  dimensionUnit?: string
}

interface PackageDetailsData {
  marksAndNumbers: string
  descriptionOfGoods: string
  hsCodes: { id: string; code: string }[]
  hazardousMaterials: { id: string; details: string }[]
}

const montserratFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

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


export default function ShippingQuote() {
  const [language, setLanguage] = useState<"en" | "es">("es")
  const [activeTab, setActiveTab] = useState("lcl")
  const [showAdditionalServices, setShowAdditionalServices] = useState(false)
  const [showFCLResults, setShowFCLResults] = useState(false)
  const [showLCLResults, setShowLCLResults] = useState(false)
  const [showAirResults, setShowAirResults] = useState(false)
  const [showTruckResults, setShowTruckResults] = useState(false)
  // Estados para door-to-door services
  const [showDoorPickupTruck, setShowDoorPickupTruck] = useState(false)
  const [showDoorDeliveryTruck, setShowDoorDeliveryTruck] = useState(false)
  const [doorPickupTruckData, setDoorPickupTruckData] = useState({
    origin: "",
    destination: "",
    cargoWeight: "",
    vehicleType: "",
    pickupAddress: "",
    deliveryAddress: "",
  })
  const [doorDeliveryTruckData, setDoorDeliveryTruckData] = useState({
    origin: "",
    destination: "",
    cargoWeight: "",
    vehicleType: "",
    pickupAddress: "",
    deliveryAddress: "",
  })
  const [formData, setFormData] = useState<{
    origin: string
    destination: string
    totalPieces: string
    totalWeight: string
    totalVolume: string
    commodityGroup: string
    description: string
    doorPickup: boolean
    doorDelivery: boolean
    insurance: boolean
    insuranceValue: string
    temperatureControl: boolean
    dangerousCargo: boolean
    userEmail: string
    airPackages: AirPackage[]
    packageDetails: PackageDetailsData
  // Operation type (import/export)
  operationType: "import" | "export"
    // FCL specific fields
    fclContainerType: "20" | "40" | "40HQ"
    fclOrigin: string
    fclDestination: string
    // LCL specific fields
    lclOrigin: string
    lclDestination: string
    // Air specific fields
    airOrigin: string
    airDestination: string
    // Truck specific fields
    truckOrigin: string
    truckDestination: string
    truckCargoWeight: string
    truckVehicleType: string
  }>({
    origin: "",
    destination: "",
    totalPieces: "",
    totalWeight: "0",
    totalVolume: "0.000",
    commodityGroup: "",
    description: "",
    doorPickup: false,
    doorDelivery: false,
    insurance: false,
    insuranceValue: "",
    temperatureControl: false,
    dangerousCargo: false,
    userEmail: "",
    // Air freight specific fields - now using array for multiple packages
    airPackages: [{ id: "1", length: "", width: "", height: "", weight: "", dimensionUnit: "cm" }],
    // Package details
    packageDetails: {
      marksAndNumbers: "",
      descriptionOfGoods: "",
      hsCodes: [{ id: "1", code: "" }],
      hazardousMaterials: [{ id: "1", details: "" }]
    },
  // Operation type
  operationType: "import",
    // FCL specific fields
    fclContainerType: "20",
    fclOrigin: "",
    fclDestination: "",
    // LCL specific fields
    lclOrigin: "",
    lclDestination: "",
    // Air specific fields
    airOrigin: "",
    airDestination: "",
    // Truck specific fields
    truckOrigin: "",
    truckDestination: "",
    truckCargoWeight: "",
    truckVehicleType: "",
  })

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const browserLang = navigator.language.toLowerCase()
      if (browserLang.startsWith("en")) {
        setLanguage("en")
      } else if (browserLang.startsWith("es")) {
        setLanguage("es")
      }
    }
  }, [])

  // Calculate door service costs
  const doorPickupCost = useMemo(() => {
    if (!formData.doorPickup || !showDoorPickupTruck) return 0
    return getDoorPickupCost(doorPickupTruckData, formData.insurance, formData.insuranceValue)
  }, [formData.doorPickup, showDoorPickupTruck, doorPickupTruckData, formData.insurance, formData.insuranceValue])

  const doorDeliveryCost = useMemo(() => {
    if (!formData.doorDelivery || !showDoorDeliveryTruck) return 0
    return getDoorDeliveryCost(doorDeliveryTruckData, formData.insurance, formData.insuranceValue)
  }, [formData.doorDelivery, showDoorDeliveryTruck, doorDeliveryTruckData, formData.insurance, formData.insuranceValue])

  // Auto-convert weight from CARGO DETAILS (kg) to tons for Door Pickup and Door Delivery only
  useEffect(() => {
    if (formData.totalWeight) {
      const weightInKg = parseFloat(formData.totalWeight)
      if (!isNaN(weightInKg) && weightInKg > 0) {
        const weightInTons = (weightInKg / 1000).toFixed(3) // Convert kg to tons with 3 decimal places
        
        // Auto-select vehicle type based on weight in tons
        const autoVehicleType = parseFloat(weightInTons) <= 22 ? "PATINETA" : "T. MULA 2 EJES CONTENEDOR 40"
        
        // Update door pickup truck data if it's active
        if (showDoorPickupTruck) {
          setDoorPickupTruckData((prev) => ({
            ...prev,
            cargoWeight: weightInTons,
            vehicleType: autoVehicleType
          }))
        }
        
        // Update door delivery truck data if it's active
        if (showDoorDeliveryTruck) {
          setDoorDeliveryTruckData((prev) => ({
            ...prev,
            cargoWeight: weightInTons,
            vehicleType: autoVehicleType
          }))
        }
      }
    }
  }, [formData.totalWeight, showDoorPickupTruck, showDoorDeliveryTruck])

  const handleInputChange = (field: string, value: string | boolean | number | AirPackage[] | PackageDetailsData | "20" | "40" | "40HQ") => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    
    // Auto-update vehicle type when cargo weight changes for main truck calculator
    if (field === "truckCargoWeight" && typeof value === "string") {
      const weight = parseFloat(value)
      if (!isNaN(weight) && weight > 0) {
        // Auto-select vehicle type based on weight
        const autoVehicleType = weight <= 22 ? "PATINETA" : "T. MULA 2 EJES CONTENEDOR 40"
        setFormData((prev) => ({
          ...prev,
          [field]: value,
          truckVehicleType: autoVehicleType
        }))
      }
    }
    
    // Manejar activación/desactivación de Door Pickup
    if (field === "doorPickup") {
      setShowDoorPickupTruck(value as boolean)
      if (!(value as boolean)) {
        setDoorPickupTruckData({
          origin: "",
          destination: "",
          cargoWeight: "",
          vehicleType: "",
          pickupAddress: "",
          deliveryAddress: "",
        })
      }
    }
    
    // Manejar activación/desactivación de Door Delivery
    if (field === "doorDelivery") {
      setShowDoorDeliveryTruck(value as boolean)
      if (!(value as boolean)) {
        setDoorDeliveryTruckData({
          origin: "",
          destination: "",
          cargoWeight: "",
          vehicleType: "",
          pickupAddress: "",
          deliveryAddress: "",
        })
      }
    }
    
    // Reset FCL results when FCL fields change
    if (field === "fclOrigin" || field === "fclDestination" || field === "fclContainerType") {
      setShowFCLResults(false)
    }
    
    // Reset LCL results when LCL fields change
    if (field === "lclOrigin" || field === "lclDestination") {
      setShowLCLResults(false)
    }
    
    // Reset Truck results when Truck fields change
    if (field === "truckOrigin" || field === "truckDestination" || field === "truckCargoWeight" || field === "truckVehicleType") {
      setShowTruckResults(false)
    }
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    setShowFCLResults(false) // Reset FCL results when changing tabs
    setShowLCLResults(false) // Reset LCL results when changing tabs
    setShowTruckResults(false) // Reset Truck results when changing tabs
  }

  // Funciones para manejar cambios en door pickup truck
  const handleDoorPickupTruckChange = (field: string, value: string) => {
    // Prevent manual changes to cargoWeight as it's auto-calculated from CARGO DETAILS
    if (field === "cargoWeight") {
      return // Ignore manual changes to cargo weight for door services
    }
    
    setDoorPickupTruckData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Funciones para manejar cambios en door delivery truck
  const handleDoorDeliveryTruckChange = (field: string, value: string) => {
    // Prevent manual changes to cargoWeight as it's auto-calculated from CARGO DETAILS
    if (field === "cargoWeight") {
      return // Ignore manual changes to cargo weight for door services
    }
    
    setDoorDeliveryTruckData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation for all service types
    if (!formData.userEmail) {
      toast.warning(language === "es" ? "Por favor completa el campo de correo electrónico (*)." : "Please fill in the email field (*).");
      return;
    }

    // Dangerous cargo validation - must have hazardous materials details
    if (formData.dangerousCargo) {
      const hasHazardousMaterials = formData.packageDetails?.hazardousMaterials?.some(
        material => material.details && material.details.trim() !== ""
      );
      
      if (!hasHazardousMaterials) {
        toast.warning(
          language === "es" 
            ? "Debes completar los detalles de materiales peligrosos en PACKAGE DETAILS cuando seleccionas carga peligrosa." 
            : "You must complete the hazardous materials details in PACKAGE DETAILS when selecting dangerous cargo."
        );
        return;
      }
    }

    // FCL specific validation and handling
    if (activeTab === "fcl") {
      if (!formData.fclOrigin || !formData.fclDestination || !formData.fclContainerType) {
        toast.warning(language === "es" ? "Por favor selecciona puerto origen, destino y tipo de contenedor para FCL." : "Please select origin port, destination port and container type for FCL.");
        return;
      }
      
      // Validate cargo details for FCL
      if (!formData.totalWeight || !formData.commodityGroup) {
        toast.warning(language === "es" ? "Por favor completa los detalles de la carga (peso y grupo de mercancía)." : "Please complete cargo details (weight and commodity group).");
        return;
      }
      
      // For FCL, show results instead of submitting
      setShowFCLResults(true);
      toast.success(language === "es" ? "Resultados FCL actualizados." : "FCL results updated.");
      return;
    } 
    // LCL specific validation and handling
    else if (activeTab === "lcl") {
      if (!formData.lclOrigin || !formData.lclDestination) {
        toast.warning(language === "es" ? "Por favor selecciona puerto origen y destino para LCL." : "Please select origin and destination ports for LCL.");
        return;
      }
      // For LCL, show results instead of submitting
      setShowLCLResults(true);
      toast.success(language === "es" ? "Resultados LCL actualizados." : "LCL results updated.");
      return;
    } 
    // Air specific validation and handling
    else if (activeTab === "air") {
      if (!formData.airOrigin || !formData.airDestination) {
        toast.warning(language === "es" ? "Por favor selecciona aeropuerto origen y destino para Aéreo." : "Please select origin and destination airports for Air.");
        return;
      }
      // Check if packages have dimensions and weight
      const hasValidPackages = formData.airPackages.some(pkg => 
        pkg.length && pkg.width && pkg.height && pkg.weight &&
        parseFloat(pkg.length) > 0 && parseFloat(pkg.width) > 0 && 
        parseFloat(pkg.height) > 0 && parseFloat(pkg.weight) > 0
      );
      if (!hasValidPackages) {
        toast.warning(language === "es" ? "Por favor ingresa las dimensiones y peso de al menos un paquete." : "Please enter dimensions and weight for at least one package.");
        return;
      }
      // For Air, show results instead of submitting
      setShowAirResults(true);
      toast.success(language === "es" ? "Resultados Aéreo actualizados." : "Air results updated.");
      return;
    } 
    // Truck specific validation and handling
    else if (activeTab === "truck") {
      if (!formData.truckOrigin || !formData.truckDestination || !formData.truckCargoWeight) {
        toast.warning(language === "es" ? "Por favor selecciona origen, destino e ingresa el peso de carga para Terrestre." : "Please select origin, destination and enter cargo weight for Truck.");
        return;
      }
      // For Truck, show results instead of submitting
      setShowTruckResults(true);
      toast.success(language === "es" ? "Resultados Terrestre actualizados." : "Truck results updated.");
      return;
    } 
    else {
      // Validation for other service types (Air)
      if (!formData.origin || !formData.destination || !formData.totalWeight || !formData.totalVolume || !formData.commodityGroup) {
        toast.warning(language === "es" ? "Por favor completa todos los campos obligatorios (*)." : "Please fill in all required fields (*).");
        return;
      }
    }

    const payload = { ...formData, serviceType: activeTab };
    try {
      const response = await fetch('/api/shipping-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        toast.success(language === "es" ? "Correo enviado exitosamente." : "Email sent successfully.");
      } else {
        toast.error(language === "es" ? "Error al enviar correo." : "Error sending email.");
      }
    } catch (error) {
      console.error("Error en el envío:", error);
      toast.error(language === "es" ? "Error en el envío del formulario." : "Error submitting form.");
    }
    console.log("Quote request:", payload);
  };

  return (
    <div className={`min-h-full ${montserratFont.className}`}>
      <Toaster richColors position="top-right" />

      <div className="text-[#0F4B66] space-y-6">
        {/* Page Header */}
        <PageHeader 
          language={language} 
          onLanguageChange={setLanguage} 
        />

        {/* Service Type Selection */}
        <ServiceTypeSelector 
          language={language} 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />

        {/* Quote Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >

          {/* Operation Type Selection */}
          <motion.div variants={fadeInUp}>
            <div className="border rounded-lg p-4 sm:p-5 bg-white/50 dark:bg-gray-800/60 shadow-sm">
              <h3 className="text-sm font-semibold mb-3 text-[#1C89BB]">
                {language === "en" ? "Operation Type" : "Tipo de Operación"}
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: "import", labelEn: "Import", labelEs: "Importación" },
                  { value: "export", labelEn: "Export", labelEs: "Exportación" },
                ].map(opt => {
                  const active = formData.operationType === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleInputChange("operationType", opt.value)}
                      className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1C89BB]/60 dark:focus:ring-[#1C89BB]/40
                        ${active
                          ? 'bg-[#1C89BB] text-white border-[#1C89BB] shadow'
                          : 'bg-white text-[#0F4B66] dark:bg-gray-700/70 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 hover:text-[#0F4B66] dark:hover:text-white'}
                      `}
                      aria-pressed={active}
                    >
                      {language === 'en' ? opt.labelEn : opt.labelEs}
                    </button>
                  )
                })}
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                {language === 'en'
                  ? (formData.operationType === 'import'
                      ? 'You are quoting an import operation (cargo arriving into destination country).'
                      : 'You are quoting an export operation (cargo departing from origin country).')
                  : (formData.operationType === 'import'
                      ? 'Estás cotizando una operación de importación (carga que llega al país de destino).'
                      : 'Estás cotizando una operación de exportación (carga que sale del país de origen).')}
              </p>
            </div>
          </motion.div>


          {/* Truck Calculator - only show for Truck service type */}
          {activeTab === "truck" && (
            <motion.div variants={fadeInUp}>
              <TruckCalculator
                language={language}
                selectedOrigin={formData.truckOrigin}
                selectedDestination={formData.truckDestination}
                cargoWeight={formData.truckCargoWeight}
                vehicleType={formData.truckVehicleType}
                showResults={showTruckResults}
                onOriginChange={(value) => handleInputChange("truckOrigin", value)}
                onDestinationChange={(value) => handleInputChange("truckDestination", value)}
                onCargoWeightChange={(value) => handleInputChange("truckCargoWeight", value)}
                onVehicleTypeChange={(value) => handleInputChange("truckVehicleType", value)}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
              />
            </motion.div>
          )}

          {/* LCL Calculator - only show for LCL service type */}
          {activeTab === "lcl" && (
            <motion.div variants={fadeInUp}>
              <LCLCalculator
                language={language}
                selectedOrigin={formData.lclOrigin}
                selectedDestination={formData.lclDestination}
                onOriginChange={(value) => handleInputChange("lclOrigin", value)}
                onDestinationChange={(value) => handleInputChange("lclDestination", value)}
              />
            </motion.div>
          )}

          {/* FCL Calculator - only show for FCL service type */}
          {activeTab === "fcl" && (
            <motion.div variants={fadeInUp}>
              <FCLCalculator
                language={language}
                selectedOrigin={formData.fclOrigin}
                selectedDestination={formData.fclDestination}
                containerType={formData.fclContainerType}
                showResults={showFCLResults}
                onOriginChange={(value) => handleInputChange("fclOrigin", value)}
                onDestinationChange={(value) => handleInputChange("fclDestination", value)}
                onContainerTypeChange={(value) => handleInputChange("fclContainerType", value)}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
              />
            </motion.div>
          )}

          {/* Air Calculator - only show for Air service type */}
          {activeTab === "air" && (
            <motion.div variants={fadeInUp}>
              <AirCalculator
                language={language}
                selectedOrigin={formData.airOrigin}
                selectedDestination={formData.airDestination}
                onOriginChange={(value) => handleInputChange("airOrigin", value)}
                onDestinationChange={(value) => handleInputChange("airDestination", value)}
              />
            </motion.div>
          )}

          {/* Contact Information */}
          <motion.div variants={fadeInUp}>
            <ContactInformation
              language={language}
              userEmail={formData.userEmail}
              onEmailChange={(value) => handleInputChange("userEmail", value)}
            />
          </motion.div>

          {/* Cargo Details - moved above Services (shown for FCL, LCL and Air) */}
          {(activeTab === "fcl" || activeTab === "lcl" || activeTab === "air") && (
            <motion.div variants={fadeInUp}>
              <CargoDetails
                language={language}
                serviceType={activeTab}
                totalPieces={formData.totalPieces}
                totalWeight={formData.totalWeight}
                totalVolume={formData.totalVolume}
                commodityGroup={formData.commodityGroup}
                description={formData.description}
                temperatureControl={formData.temperatureControl}
                dangerousCargo={formData.dangerousCargo}
                airPackages={formData.airPackages}
                packageDetails={formData.packageDetails}
                onTotalPiecesChange={(value) => handleInputChange("totalPieces", value)}
                onTotalWeightChange={(value) => handleInputChange("totalWeight", value)}
                onTotalVolumeChange={(value) => handleInputChange("totalVolume", value)}
                onCommodityGroupChange={(value) => handleInputChange("commodityGroup", value)}
                onDescriptionChange={(value) => handleInputChange("description", value)}
                onTemperatureControlChange={(value) => handleInputChange("temperatureControl", value)}
                onDangerousCargoChange={(value) => handleInputChange("dangerousCargo", value)}
                onAirPackagesChange={(packages) => handleInputChange("airPackages", packages)}
                onPackageDetailsChange={(details) => handleInputChange("packageDetails", details)}
              />
            </motion.div>
          )}

          {/* Services */}
          <motion.div variants={fadeInUp}>
            <Services
              language={language}
              activeTab={activeTab}
              doorPickup={formData.doorPickup}
              doorDelivery={formData.doorDelivery}
              insurance={formData.insurance}
              insuranceValue={formData.insuranceValue}
              showAdditionalServices={showAdditionalServices}
              onDoorPickupChange={(value) => handleInputChange("doorPickup", value)}
              onDoorDeliveryChange={(value) => handleInputChange("doorDelivery", value)}
              onInsuranceChange={(value) => handleInputChange("insurance", value)}
              onInsuranceValueChange={(value) => handleInputChange("insuranceValue", value)}
              onToggleAdditionalServices={() => setShowAdditionalServices(!showAdditionalServices)}
              onApplyServices={() => setShowAdditionalServices(false)}
            />
          </motion.div>

          {/* Door Pickup Truck Calculator */}
          <AnimatePresence>
            {showDoorPickupTruck && (
              <motion.div 
                variants={fadeInUp}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="border-l-4 border-blue-500 pl-4 bg-blue-50/30 dark:bg-blue-900/10 rounded-r-lg p-4 mb-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1C89BB] flex items-center gap-2">
                    🚚 {language === "en" 
                      ? "Door Pickup - Ground Transportation Cost" 
                      : "Recogida a Domicilio - Costo Transporte Terrestre"}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {language === "en" 
                      ? "Calculate the additional cost for pickup from your location to the origin port/terminal."
                      : "Calcula el costo adicional por la recogida desde tu ubicación hasta el puerto/terminal de origen."}
                  </p>
                  <TruckCalculator
                    language={language}
                    selectedOrigin={doorPickupTruckData.origin}
                    selectedDestination={doorPickupTruckData.destination}
                    cargoWeight={doorPickupTruckData.cargoWeight}
                    vehicleType={doorPickupTruckData.vehicleType}
                    showResults={true}
                    onOriginChange={(value) => handleDoorPickupTruckChange("origin", value)}
                    onDestinationChange={(value) => handleDoorPickupTruckChange("destination", value)}
                    onCargoWeightChange={(value) => handleDoorPickupTruckChange("cargoWeight", value)}
                    onVehicleTypeChange={(value) => handleDoorPickupTruckChange("vehicleType", value)}
                    insurance={formData.insurance}
                    insuranceValue={formData.insuranceValue}
                    pickupAddress={doorPickupTruckData.pickupAddress}
                    onPickupAddressChange={(value) => handleDoorPickupTruckChange("pickupAddress", value)}
                    showPickupAddress={true}
                    showDeliveryAddress={false}
                    isDoorService={true}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Door Delivery Truck Calculator */}
          <AnimatePresence>
            {showDoorDeliveryTruck && (
              <motion.div 
                variants={fadeInUp}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="border-l-4 border-green-500 pl-4 bg-green-50/30 dark:bg-green-900/10 rounded-r-lg p-4 mb-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1C89BB] flex items-center gap-2">
                    🚛 {language === "en" 
                      ? "Door Delivery - Ground Transportation Cost" 
                      : "Entrega a Domicilio - Costo Transporte Terrestre"}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {language === "en" 
                      ? "Calculate the additional cost for delivery from the destination port/terminal to your location."
                      : "Calcula el costo adicional por la entrega desde el puerto/terminal de destino hasta tu ubicación."}
                  </p>
                  <TruckCalculator
                    language={language}
                    selectedOrigin={doorDeliveryTruckData.origin}
                    selectedDestination={doorDeliveryTruckData.destination}
                    cargoWeight={doorDeliveryTruckData.cargoWeight}
                    vehicleType={doorDeliveryTruckData.vehicleType}
                    showResults={true}
                    onOriginChange={(value) => handleDoorDeliveryTruckChange("origin", value)}
                    onDestinationChange={(value) => handleDoorDeliveryTruckChange("destination", value)}
                    onCargoWeightChange={(value) => handleDoorDeliveryTruckChange("cargoWeight", value)}
                    onVehicleTypeChange={(value) => handleDoorDeliveryTruckChange("vehicleType", value)}
                    insurance={formData.insurance}
                    insuranceValue={formData.insuranceValue}
                    deliveryAddress={doorDeliveryTruckData.deliveryAddress}
                    onDeliveryAddressChange={(value) => handleDoorDeliveryTruckChange("deliveryAddress", value)}
                    showPickupAddress={false}
                    showDeliveryAddress={true}
                    isDoorService={true}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FCL Available Rates - show for FCL service type only and when data is complete */}
          {activeTab === "fcl" && formData.fclOrigin && formData.fclDestination && showFCLResults && (
            <motion.div variants={fadeInUp}>
              <AvailableRatesFCL
                language={language}
                selectedOrigin={formData.fclOrigin}
                selectedDestination={formData.fclDestination}
                containerType={formData.fclContainerType}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
                doorPickupCost={doorPickupCost}
                doorDeliveryCost={doorDeliveryCost}
              />
            </motion.div>
          )}

          {/* LCL Available Rates - show for LCL service type only and when data is complete */}
          {activeTab === "lcl" && formData.lclOrigin && formData.lclDestination && showLCLResults && (
            <motion.div variants={fadeInUp}>
              <AvailableRatesLCL
                language={language}
                selectedOrigin={formData.lclOrigin}
                selectedDestination={formData.lclDestination}
                airPackages={formData.airPackages}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
                doorPickupCost={doorPickupCost}
                doorDeliveryCost={doorDeliveryCost}
                operationType={formData.operationType}
              />
            </motion.div>
          )}

          {/* Air Available Rates - show for Air service type only and when data is complete */}
          {activeTab === "air" && formData.airOrigin && formData.airDestination && showAirResults && (
            <motion.div variants={fadeInUp}>
              <AvailableRatesAir
                language={language}
                selectedOrigin={formData.airOrigin}
                selectedDestination={formData.airDestination}
                airPackages={formData.airPackages}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
                doorPickupCost={doorPickupCost}
                doorDeliveryCost={doorDeliveryCost}
              />
            </motion.div>
          )}

          {/* Truck Available Rates - show for Truck service type only and when data is complete */}
          {activeTab === "truck" && formData.truckOrigin && formData.truckDestination && formData.truckCargoWeight && showTruckResults && (
            <motion.div variants={fadeInUp}>
              <AvailableRatesTruck
                language={language}
                selectedOrigin={formData.truckOrigin}
                selectedDestination={formData.truckDestination}
                cargoWeight={formData.truckCargoWeight}
                vehicleType={formData.truckVehicleType}
                insurance={formData.insurance}
                insuranceValue={formData.insuranceValue}
                doorPickupCost={doorPickupCost}
                doorDeliveryCost={doorDeliveryCost}
              />
            </motion.div>
          )}

          {/* Submit Section */}
          <SubmitSection 
            language={language} 
            onSubmit={handleSubmit} 
          />
        </motion.form>
      </div>
    </div>
  )
}