"use client"

import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { motion } from "framer-motion"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import {
  Truck,
  Briefcase,
  Anchor,
  Plane,
  Package,
  DollarSign,
  Weight,
  Ruler,
  FileText,
  ShieldCheck,
  CheckCircle,
} from "lucide-react"
import { useState, useEffect } from "react"
import CountrySelector from "../../components/CountrySelector"

// Dial codes mapping and helper
const dialCodes: Record<string, string> = {
  CO: "+57", PA: "+507", MX: "+52", CR: "+506", GT: "+502", US: "+1", EC: "+593", PE: "+51", CL: "+56", AR: "+54",
  BR: "+55", VE: "+58", UY: "+598", PY: "+595", BO: "+591", SV: "+503", HN: "+504", NI: "+505", DO: "+1", CU: "+53",
  PR: "+1", ES: "+34", FR: "+33", DE: "+49", IT: "+39", GB: "+44", NL: "+31", CA: "+1", CN: "+86", JP: "+81",
  KR: "+82", IN: "+91", RU: "+7", AU: "+61", NZ: "+64", ZA: "+27", EG: "+20", MA: "+212", NG: "+234", KE: "+254"
}
function getDialCode(code: string) { return code ? (dialCodes[code.toUpperCase()] || "+") : "+" }

interface FormValues {
  company_name: string
  client_type: "freightAgent" | "endCustomer"
  email: string
  phone: string
  country: string
  operation_type: "import" | "export" | "both"
  negotiation_term: string
  service: string
  origin: string
  destination: string
  product_type: string
  merchandise_value?: string
  cargo_description?: string
  weight_unit: string
  total_weight: string
  package_count: string
  packaging_unit: string
  total_volume?: string
  length_measurement?: string
  width_measurement?: string
  height_measurement?: string
  observations?: string
  integral_services?: string[]
}

export default function CotizaTuCargaPage() {
  const [language, setLanguage] = useState<"en" | "es">("es")
  const [isSubmitting, setIsSubmitting] = useState(false) // State for submission status
  const [submitted, setSubmitted] = useState(false) // State for success message

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const t = {
    title: language === "en" ? "Quote Your Load" : "Cotiza Tu Carga",
    subtitle:
      language === "en"
        ? "Start your operation by describing your load easily and quickly"
        : "Comienza tu operación describiendo tu carga de manera fácil y rápida",
    clientInfo: language === "en" ? "Client Information" : "Información del Cliente",
    companyName: language === "en" ? "Company Name *" : "Nombre Empresa *",
    clientType: language === "en" ? "Client Type *" : "Tipo de cliente *",
    freightAgent: language === "en" ? "Freight Agent" : "Agente de Carga",
    finalClient: language === "en" ? "Final Client" : "Cliente final",
    clientEmail: language === "en" ? "Client Email" : "Correo Electrónico del Cliente",
    contactPhone: language === "en" ? "Contact Phone" : "Teléfono de Contacto",
  countryLabel: language === "en" ? "Country" : "País",
    operationDetails: language === "en" ? "Operation Details" : "Detalles de la Operación",
    operationType: language === "en" ? "Operation Type *" : "Tipo de Operación *",
    importation: language === "en" ? "Importation" : "Importación",
    exportation: language === "en" ? "Exportation" : "Exportación",
    both: language === "en" ? "Both" : "Ambas",
    negotiationTerm: language === "en" ? "Negotiation Term *" : "Término de Negociación *",
    selectTerm: language === "en" ? "Select a term" : "Seleccione un término",
    service: language === "en" ? "Service *" : "Servicio *",
    selectService: language === "en" ? "Select a service" : "Seleccione un servicio",
    origin: language === "en" ? "Origin *" : "Origen *",
    destination: language === "en" ? "Destination *" : "Destino *",
    loadDetails: language === "en" ? "Load Details" : "Detalles de la Carga",
    productType: language === "en" ? "Product Type *" : "Tipo de Producto *",
    selectProductType: language === "en" ? "Select a product type" : "Seleccione un tipo de producto",
    merchandiseValue: language === "en" ? "Merchandise Value" : "Valor de la Mercancía",
    valueInUSD: language === "en" ? "Value in USD" : "Valor en USD",
    loadDescription: language === "en" ? "Load Description" : "Descripción de la Carga",
    briefDescription: language === "en" ? "Briefly describe the load" : "Describa brevemente la carga",
    measurementsAndWeight: language === "en" ? "Measurements and Weight" : "Medidas y Peso",
    weightUnit: language === "en" ? "Weight Unit" : "Unidad de Medida (Peso)",
    selectUnit: language === "en" ? "Select a unit" : "Seleccione una unidad",
    totalWeight: language === "en" ? "Total Weight" : "Peso Total",
    numberOfPackages: language === "en" ? "Number of Packages" : "Número de Bultos",
    packagingUnit: language === "en" ? "Packaging Unit" : "Unidad de Embalaje",
    dimensions: language === "en" ? "Dimensions" : "Dimensiones",
    totalVolume: language === "en" ? "Total Volume" : "Volumen Total",
    volumeInM3: language === "en" ? "Volume in m³" : "Volumen en m³",
    lengthMeasurement: language === "en" ? "Length Measurement (cm)" : "Medida Largo (cm)",
    widthMeasurement: language === "en" ? "Width Measurement (cm)" : "Medida Ancho (cm)",
    heightMeasurement: language === "en" ? "Height Measurement (cm)" : "Medida Alto (cm)",
    observationsAndAdditionalServices: language === "en" ? "Observations and Additional Services" : "Observaciones y Servicios Adicionales",
    additionalObservations: language === "en" ? "Additional Observations" : "Observaciones Adicionales",
    enterObservationsHere: language === "en" ? "Enter any additional observations here" : "Ingrese cualquier observación adicional aquí",
    integralServices: language === "en" ? "Integral Services" : "Servicios Integrales",
    selectAdditionalServices: language === "en" ? "Select the additional services you need" : "Seleccione los servicios adicionales que necesita",
    sendQuote: language === "en" ? "Send Quote" : "Enviar Cotización",
    sendingQuote: language === "en" ? "Sending..." : "Enviando...", // Added for button text
    quoteSentSuccess: language === "en" ? "Quote request sent successfully! We will contact you soon." : "¡Solicitud de cotización enviada con éxito! Nos pondremos en contacto pronto.", // Added for success message
    maritimeLCL: language === "en" ? "Maritime LCL" : "Marítimo LCL",
    maritimeFCL: language === "en" ? "Maritime FCL" : "Marítimo FCL",
    air: language === "en" ? "Air" : "Aéreo",
    projectLoad: language === "en" ? "Project Load" : "Carga proyecto",
    generalLoad: language === "en" ? "General Load" : "Carga General",
    dangerousLoad: language === "en" ? "Dangerous Load" : "Carga Peligrosa",
    perishableLoad: language === "en" ? "Perishable Load" : "Carga Perecedera",
    kilograms: language === "en" ? "Kilograms (kg)" : "Kilogramos (kg)",
    pounds: language === "en" ? "Pounds (lb)" : "Libras (lb)",
    tons: language === "en" ? "Tons (ton)" : "Toneladas (ton)",
    pallets: language === "en" ? "Pallets" : "Pallets",
    boxes: language === "en" ? "Boxes" : "Cajas",
    container: language === "en" ? "Container" : "Contenedor",
    cargoInsurance: language === "en" ? "Cargo Insurance" : "Seguro de Carga",
    customsBrokerage: language === "en" ? "Customs Brokerage" : "Agenciamiento Aduanero",
    nationalTransportation: language === "en" ? "National Transportation" : "Transporte Nacional",
    otmTransportation: language === "en" ? "OTM Transportation" : "Transporte OTM",
    freeZoneDeposit: language === "en" ? "Free Zone Deposit" : "Depósito Zona Franca",
    enabledDeposit: language === "en" ? "Enabled Deposit" : "Deposito Habilitado",
  }

  const form = useForm<FormValues>({
    defaultValues: {
      company_name: "",
      client_type: "freightAgent",
      email: "",
      phone: "",
  country: "",
      operation_type: "import",
      negotiation_term: "",
      service: "",
      origin: "",
      destination: "",
      product_type: "",
      merchandise_value: "",
      cargo_description: "",
      weight_unit: "",
      total_weight: "",
      package_count: "",
      packaging_unit: "",
      total_volume: "",
      length_measurement: "",
      width_measurement: "",
      height_measurement: "",
      observations: "",
      integral_services: [],
    },
  })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true) // Start submission
    setSubmitted(false) // Reset submitted state
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(values)
      });

      const result = await response.json();

      if (!result.success) {
        console.error("Error saving to Supabase:", result.error);
        // Handle error display if needed
      } else {
        console.log("Successfully saved to Supabase:", result.data);
        setSubmitted(true); // Set submitted to true on success
        // Reset form after a delay
        setTimeout(() => {
          form.reset(); // Reset form fields
          setSubmitted(false); // Hide success message
        }, 5000); // 5 seconds delay
      }
    } catch (error) {
      console.error("Error sending form:", error);
      // Handle error display if needed
    } finally {
      setIsSubmitting(false); // End submission regardless of outcome
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 font-sans">
      <Header language={language} setLanguage={setLanguage} />
      {/* ... (Banner remains the same) ... */}
      <div className="relative h-[300px] w-full bg-gradient-to-r from-anker-blue-dark to-anker-blue-light flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-anker-blue-dark to-anker-blue-light opacity-75"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
          >
            {t.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/90 text-xl max-w-2xl mx-auto"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </div>


      {/* Contenido principal */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {/* Información del Cliente */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Briefcase className="mr-2 text-blue-600" />
                  {t.clientInfo}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.countryLabel}</FormLabel>
                        <FormControl>
                          <CountrySelector
                            value={field.value}
                            onChange={field.onChange}
                            language={language}
                            theme="light"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="company_name"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.companyName}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder={t.companyName}
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="client_type"
                    // rules removed
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>{t.clientType}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value} // Use value instead of defaultValue for controlled component
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="freightAgent" />
                              </FormControl>
                              <FormLabel className="font-normal">{t.freightAgent}</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="endCustomer" />
                              </FormControl>
                              <FormLabel className="font-normal">{t.finalClient}</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    // rules removed (email pattern validation also removed for simplicity as requested)
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.clientEmail}</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.contactPhone}</FormLabel>
                        <FormControl>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm min-w-[58px] justify-center">
                              {getDialCode(form.watch("country"))}
                            </span>
                            <Input
                              type="tel"
                              placeholder="1234567890"
                              {...field}
                              className="border-gray-300 rounded-l-none"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Detalles de la Operación */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Truck className="mr-2 text-green-600" />
                  {t.operationDetails}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="operation_type"
                    // rules removed
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>{t.operationType}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value} // Use value
                            className="flex flex-col space-y-1"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="import" />
                              </FormControl>
                              <FormLabel className="font-normal">{t.importation}</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="export" />
                              </FormControl>
                              <FormLabel className="font-normal">{t.exportation}</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="both" />
                              </FormControl>
                              <FormLabel className="font-normal">{t.both}</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="negotiation_term"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.negotiationTerm}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}> {/* Use value */}
                          <FormControl>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder={t.selectTerm} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="fob">FOB</SelectItem>
                            <SelectItem value="exw">EXW</SelectItem>
                            <SelectItem value="fca">FCA</SelectItem>
                            <SelectItem value="cfr">CFR</SelectItem>
                            <SelectItem value="cif">CIF</SelectItem>
                            <SelectItem value="dap">DAP</SelectItem>
                            <SelectItem value="ddp">DDP</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.service}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}> {/* Use value */}
                          <FormControl>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder={t.selectService} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="maritimo_lcl">
                              <span className="flex items-center">
                                <Anchor className="mr-2" size={16} />
                                {t.maritimeLCL}
                              </span>
                            </SelectItem>
                            <SelectItem value="maritimo_fcl">
                              <span className="flex items-center">
                                <Anchor className="mr-2" size={16} />
                                {t.maritimeFCL}
                              </span>
                            </SelectItem>
                            <SelectItem value="aereo">
                              <span className="flex items-center">
                                <Plane className="mr-2" size={16} />
                                {t.air}
                              </span>
                            </SelectItem>
                            <SelectItem value="carga_proyecto">
                              <span className="flex items-center">
                                <Package className="mr-2" size={16} />
                                {t.projectLoad}
                              </span>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="origin"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.origin}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ciudad, País"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destination"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.destination}</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ciudad, País"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Detalles de la Carga */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Package className="mr-2 text-yellow-600" />
                  {t.loadDetails}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="product_type"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.productType}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}> {/* Use value */}
                          <FormControl>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder={t.selectProductType} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">{t.generalLoad}</SelectItem>
                            <SelectItem value="peligrosa">{t.dangerousLoad}</SelectItem>
                            <SelectItem value="perecedera">{t.perishableLoad}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="merchandise_value"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.merchandiseValue}</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <DollarSign
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                              size={16}
                            />
                            <Input
                              type="number"
                              placeholder={t.valueInUSD}
                              {...field}
                              className="pl-10 border-gray-300"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cargo_description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.loadDescription}</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={t.briefDescription}
                            className="resize-none border-gray-300"
                            {...field} // Simplified props passing
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Medidas y Peso */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Weight className="mr-2 text-red-600" />
                  {t.measurementsAndWeight}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="weight_unit"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.weightUnit}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}> {/* Use value */}
                          <FormControl>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder={t.selectUnit} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="kg">{t.kilograms}</SelectItem>
                            <SelectItem value="lb">{t.pounds}</SelectItem>
                            <SelectItem value="ton">{t.tons}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="total_weight"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.totalWeight}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder={t.totalWeight}
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="package_count"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.numberOfPackages}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder={t.numberOfPackages}
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="packaging_unit"
                    // rules removed
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.packagingUnit}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}> {/* Use value */}
                          <FormControl>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder={t.selectUnit} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="pallets">{t.pallets}</SelectItem>
                            <SelectItem value="cajas">{t.boxes}</SelectItem>
                            <SelectItem value="contenedor">{t.container}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Dimensiones */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <Ruler className="mr-2 text-indigo-600" />
                  {t.dimensions}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="total_volume"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.totalVolume}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder={t.volumeInM3}
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="length_measurement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.lengthMeasurement}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="Largo en cm"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="width_measurement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.widthMeasurement}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="Ancho en cm"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="height_measurement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.heightMeasurement}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="Alto en cm"
                            {...field}
                            className="border-gray-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Observaciones y Servicios Adicionales */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-6 flex items-center">
                  <FileText className="mr-2 text-purple-600" />
                  {t.observationsAndAdditionalServices}
                </h2>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="observations"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.additionalObservations}</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={t.enterObservationsHere}
                            className="resize-none border-gray-300"
                            {...field} // Simplified props passing
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="integral_services"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                          <FormLabel className="text-base">{t.integralServices}</FormLabel>
                          <FormDescription>{t.selectAdditionalServices}</FormDescription>
                        </div>
                        {[
                          t.cargoInsurance,
                          t.customsBrokerage,
                          t.nationalTransportation,
                          t.otmTransportation,
                          t.freeZoneDeposit,
                          t.enabledDeposit,
                        ].map((item) => (
                          <FormField
                            key={item}
                            control={form.control}
                            name="integral_services"
                            render={({ field }) => {
                              return (
                                <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...(field.value || []), item])
                                          : field.onChange(field.value?.filter((value) => value !== item))
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal">{item}</FormLabel>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </motion.div>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center justify-center space-x-2"
              >
                <CheckCircle className="h-5 w-5" />
                <span>{t.quoteSentSuccess}</span>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8" // Add margin top if needed
            >
              <Button
                type="submit"
                disabled={isSubmitting} // Disable button during submission
                className="w-full bg-anker-blue-light hover:bg-anker-blue-dark text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShieldCheck className="mr-2" />
                {isSubmitting ? t.sendingQuote : t.sendQuote} {/* Change button text */}
              </Button>
            </motion.div>
          </form>
        </Form>
      </div>
      <Footer language={language} />
    </main>
  )
}
