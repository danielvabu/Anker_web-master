"use client"
import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { MultipleSetPoints } from "../MultipleSetPoints"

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

const radioStyles = `
  .radio-group {
    display: flex;
    align-items: center;
  }
  .radio-label {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 0.875rem;
    color: #374151;
  }
  .radio-input {
    display: none;
  }
  .radio-custom {
    width: 18px;
    height: 18px;
    border: 2px solid #9ca3af;
    border-radius: 50%;
    margin-right: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }
  .radio-custom::before {
    content: '';
    width: 10px;
    height: 10px;
    background-color: #1C89BB;
    border-radius: 50%;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .radio-input:checked + .radio-custom {
    border-color: #1C89BB;
  }
  .radio-input:checked + .radio-custom::before {
    opacity: 1;
  }
  .dark .radio-label {
    color: #d1d5db;
  }
  .dark .radio-custom {
    border-color: #6b7280;
  }
  .dark .radio-input:checked + .radio-custom {
    border-color: #1C89BB;
  }
`

// Helper component for tooltips
const InfoTooltip = ({ text }: { text: string }) => (
  <TooltipProvider delayDuration={100}>
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 text-[10px] font-bold cursor-help focus:outline-none focus:ring-1 focus:ring-[#1C89BB]">
          i
        </button>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs bg-white dark:bg-gray-900 p-2 shadow-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300">
        <p>{text}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
)

interface ReeferSettingsProps {
  language: "en" | "es"
  serviceType?: string // Add serviceType to know if it's AIR
}

export const ReeferSettings: React.FC<ReeferSettingsProps> = ({ language, serviceType }) => {
  const [settings, setSettings] = useState({
    containerType: "",
    coldTreatment: "No",
    temperature: "",
    multipleSetPoints: false,
    cargoProbes: "",
    drainHoles: "Closed",
    freshAirExchange: "Closed",
    ventilationVolume: "",
    humidity: "No",
    humidityPercentage: "",
    genSetExport: "No",
    genSetImport: "No",
    // Air-specific fields
    cargoTemperature: "",
    needsDryIce: false,
  })

  const handleSettingChange = (field: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  const translations = {
    en: {
      title: "Specify your Reefer settings",
      airTitle: "Temperature Control Settings",
      recommendations: "Recommendations can be found in our",
      commodityDb: "Commodity Database",
      containerType: "Reefer container type",
      selectType: "Select reefer container type and size",
      coldTreatment: "Cold treatment",
      moreInfo: "more info",
      temperature: "Temperature",
      cargoTemperature: "Cargo Temperature",
      enterTemperature: "Enter required temperature",
      needsDryIce: "Requires Dry Ice Bags",
      multipleSetPoints: "Multiple Set Points",
      cargoProbes: "No. of Cargo Probes",
      selectItem: "Select an item",
      drainHoles: "Drain holes",
      open: "Open",
      closed: "Closed",
      freshAirExchange: "Fresh Air Exchange",
      ventilationVolume: "Ventilation volume",
      humidity: "Humidity",
      humidityPercentage: "Humidity percentage",
      genSetRequired: "GenSet required",
      duringExport: "During export",
      duringImport: "During import",
      yes: "Yes",
      no: "No",
    },
    es: {
      title: "Especifique la configuración de su Reefer",
      airTitle: "Configuración de Control de Temperatura",
      recommendations: "Puede encontrar recomendaciones en nuestra",
      commodityDb: "Base de Datos de Mercancías",
      containerType: "Tipo de contenedor Reefer",
      selectType: "Seleccione tipo y tamaño de contenedor reefer",
      coldTreatment: "Tratamiento de frío",
      moreInfo: "más info",
      temperature: "Temperatura",
      cargoTemperature: "Temperatura de la Carga",
      enterTemperature: "Ingrese la temperatura requerida",
      needsDryIce: "Requiere Bolsas de Hielo Seco",
      multipleSetPoints: "Múltiples Puntos de Consigna",
      cargoProbes: "Nº de Sondas de Carga",
      selectItem: "Seleccionar un item",
      drainHoles: "Agujeros de drenaje",
      open: "Abiertos",
      closed: "Cerrados",
      freshAirExchange: "Intercambio de Aire Fresco",
      ventilationVolume: "Volumen de ventilación",
      humidity: "Humedad",
      humidityPercentage: "Porcentaje de humedad",
      genSetRequired: "GenSet requerido",
      duringExport: "Durante la exportación",
      duringImport: "Durante la importación",
      yes: "Sí",
      no: "No",
    },
  }

  const T = translations[language]

  return (
    <>
      <style jsx>{toggleSwitchStyles}</style>
      <style jsx>{radioStyles}</style>
      <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-gray-800/60 mt-6">
        <CardHeader className="pb-4">
          <CardTitle className="text-md text-[#0F4B66] dark:text-blue-300">
            {serviceType === "air" ? T.airTitle : T.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {serviceType === "air" ? (
            // Simplified interface for AIR service
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {T.cargoTemperature} *
                </label>
                <div className="relative">
                  <Input
                    type="number"
                    value={settings.cargoTemperature}
                    onChange={e => handleSettingChange("cargoTemperature", e.target.value)}
                    placeholder={T.enterTemperature}
                    className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200 pr-8"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">°C</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {T.needsDryIce}
                </label>
                <div className="radio-group gap-x-10">
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="needsDryIce" 
                      value="true" 
                      checked={settings.needsDryIce === true}
                      onChange={() => handleSettingChange("needsDryIce", true)}
                      className="radio-input" 
                    />
                    <span className="radio-custom"></span>
                    {T.yes}
                  </label>
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="needsDryIce" 
                      value="false" 
                      checked={settings.needsDryIce === false}
                      onChange={() => handleSettingChange("needsDryIce", false)}
                      className="radio-input" 
                    />
                    <span className="radio-custom"></span>
                    {T.no}
                  </label>
                </div>
              </div>
            </div>
          ) : (
            // Original interface for other services
            <div className="space-y-6">{/* Container Type */}
          <div>
            <label className="block text-sm font-medium mb-1.5">{T.containerType}</label>
            <Input
              placeholder={T.selectType}
              value={settings.containerType}
              onChange={e => handleSettingChange("containerType", e.target.value)}
              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200"
            />
          </div>

          {/* Cold Treatment and Temperature */}
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.coldTreatment} <InfoTooltip text={T.moreInfo} />
              </label>
              <div className="radio-group gap-x-10">
                <label className="radio-label">
                  <input type="radio" name="coldTreatment" value="Yes" checked={settings.coldTreatment === "Yes"} onChange={e => handleSettingChange("coldTreatment", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.yes}
                </label>
                <label className="radio-label">
                  <input type="radio" name="coldTreatment" value="No" checked={settings.coldTreatment === "No"} onChange={e => handleSettingChange("coldTreatment", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.no}
                </label>
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.temperature} <InfoTooltip text="Set the required temperature" />
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={settings.temperature}
                  onChange={e => handleSettingChange("temperature", e.target.value)}
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200 pr-8"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">°C</span>
              </div>
            </div>
          </div>

          {/* Multiple Set Points Toggle */}
          <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
            <label className="flex items-center gap-2 text-sm font-medium">
              {T.multipleSetPoints} <InfoTooltip text="Enable multiple temperature set points" />
            </label>
            <div className="flex items-center gap-3">
              <span>{settings.multipleSetPoints ? T.yes : T.no}</span>
              <input type="checkbox" className="toggle-switch" checked={settings.multipleSetPoints} onChange={e => handleSettingChange("multipleSetPoints", e.target.checked)} />
            </div>
          </div>

          {/* Multiple Set Points Component */}
          {settings.multipleSetPoints && (
            <MultipleSetPoints 
              language={language}
              onSetPointsChange={(setPoints) => {
                console.log("Set points updated:", setPoints)
              }}
            />
          )}

          {/* Cargo Probes and Drain Holes */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.cargoProbes} <InfoTooltip text="Number of cargo probes" />
              </label>
              <Select onValueChange={value => handleSettingChange("cargoProbes", value)}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] w-full dark:bg-gray-700 dark:text-gray-200">
                  <SelectValue placeholder={T.selectItem} />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:text-gray-200">
                  <SelectItem value="1" className="dark:focus:bg-gray-700">1</SelectItem>
                  <SelectItem value="2" className="dark:focus:bg-gray-700">2</SelectItem>
                  <SelectItem value="3" className="dark:focus:bg-gray-700">3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.drainHoles} <InfoTooltip text="Drain hole status" />
              </label>
              <div className="radio-group gap-x-10">
                <label className="radio-label">
                  <input type="radio" name="drainHoles" value="Open" checked={settings.drainHoles === "Open"} onChange={e => handleSettingChange("drainHoles", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.open}
                </label>
                <label className="radio-label">
                  <input type="radio" name="drainHoles" value="Closed" checked={settings.drainHoles === "Closed"} onChange={e => handleSettingChange("drainHoles", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.closed}
                </label>
              </div>
            </div>
          </div>

          {/* Fresh Air Exchange and Ventilation */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.freshAirExchange} <InfoTooltip text="Fresh air exchange status" />
              </label>
              <div className="radio-group gap-x-10">
                <label className="radio-label">
                  <input type="radio" name="freshAirExchange" value="Open" checked={settings.freshAirExchange === "Open"} onChange={e => handleSettingChange("freshAirExchange", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.open}
                </label>
                <label className="radio-label">
                  <input type="radio" name="freshAirExchange" value="Closed" checked={settings.freshAirExchange === "Closed"} onChange={e => handleSettingChange("freshAirExchange", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.closed}
                </label>
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.ventilationVolume}
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={settings.ventilationVolume}
                  onChange={e => handleSettingChange("ventilationVolume", e.target.value)}
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200 pr-12"
                  disabled={settings.freshAirExchange === "Closed"}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">m³/hr</span>
              </div>
            </div>
          </div>
          
          {/* Humidity */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.humidity} <InfoTooltip text="Humidity control" />
              </label>
              <div className="radio-group gap-x-10">
                <label className="radio-label">
                  <input type="radio" name="humidity" value="Yes" checked={settings.humidity === "Yes"} onChange={e => handleSettingChange("humidity", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.yes}
                </label>
                <label className="radio-label">
                  <input type="radio" name="humidity" value="No" checked={settings.humidity === "No"} onChange={e => handleSettingChange("humidity", e.target.value)} className="radio-input" />
                  <span className="radio-custom"></span>
                  {T.no}
                </label>
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                {T.humidityPercentage}
              </label>
               <div className="relative">
                <Input
                  type="number"
                  value={settings.humidityPercentage}
                  onChange={e => handleSettingChange("humidityPercentage", e.target.value)}
                  className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] dark:bg-gray-700 dark:text-gray-200 pr-8"
                  disabled={settings.humidity === "No"}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
              </div>
            </div>
          </div>

          {/* GenSet Requirements */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
             <label className="flex items-center gap-2 text-sm font-medium mb-3">
                {T.genSetRequired} <InfoTooltip text="Generator set requirement" />
              </label>
              <div className="grid grid-cols-2 gap-6">
                   <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{T.duringExport}</p>
                       <div className="radio-group gap-x-10">
                         <label className="radio-label">
                          <input type="radio" name="genSetExport" value="Yes" checked={settings.genSetExport === "Yes"} onChange={e => handleSettingChange("genSetExport", e.target.value)} className="radio-input" />
                          <span className="radio-custom"></span>
                          {T.yes}
                        </label>
                        <label className="radio-label">
                          <input type="radio" name="genSetExport" value="No" checked={settings.genSetExport === "No"} onChange={e => handleSettingChange("genSetExport", e.target.value)} className="radio-input" />
                          <span className="radio-custom"></span>
                          {T.no}
                        </label>
                      </div>
                  </div>
                   <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{T.duringImport}</p>
                       <div className="radio-group gap-x-10">
                         <label className="radio-label">
                          <input type="radio" name="genSetImport" value="Yes" checked={settings.genSetImport === "Yes"} onChange={e => handleSettingChange("genSetImport", e.target.value)} className="radio-input" />
                          <span className="radio-custom"></span>
                          {T.yes}
                        </label>
                        <label className="radio-label">
                          <input type="radio" name="genSetImport" value="No" checked={settings.genSetImport === "No"} onChange={e => handleSettingChange("genSetImport", e.target.value)} className="radio-input" />
                          <span className="radio-custom"></span>
                          {T.no}
                        </label>
                      </div>
                  </div>
              </div>
          </div>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}
