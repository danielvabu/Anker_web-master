"use client" 
import React, { useMemo, useState, useEffect } from "react"
import { Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface LCLRate {
  id: string
  code: string
  originCountry: string
  origin: string
  destinationCountry: string
  destination: string
  currency: string
  tarifaWM?: number // For single rate structure
  tarifaWM1to10?: number // For range-based structure (1-10 CBM)
  tarifaWM11to15?: number // For range-based structure (11-15 CBM)
  minima: number
  blFee: number
  transitTime: string
  frequency: string
  route: string
  validity: string
}

export interface RateCalculation {
  wmValue: number
  applicableRate: number
  freightCost: number
  baseCost: number
  insuranceCost: number
  finalCost: number
  isMinimumApplied: boolean
  rateRange?: string | null
}

export interface LCLPackage {
  id: string
  length: string
  width: string
  height: string
  weight: string
  dimensionUnit?: string
}

interface LCLCalculatorProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
}

// LCL rates data - ACTUALIZADO con plantilla real (válido 15/08/2025 al 31/08/2025)
// Notas: normalicé los nombres de países para evitar duplicados en los selectores
// (p.ej., "Korea" -> "SOUTH KOREA", "Japon" -> "JAPAN"). La columna de observaciones
// se mapea a "route" (ej. "VIA PANAMA").
export const lclRates: LCLRate[] = [
  {
    id: "1",
    code: "0050/ 2023",
    originCountry: "HONG KONG",
    origin: "HONG KONG",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 50,
    tarifaWM11to15: 55,
    minima: 55,
    blFee: 35,
    transitTime: "28",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "2",
    code: "0050/2023",
    originCountry: "CHINA",
    origin: "SHANGHAI",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 50,
    tarifaWM11to15: 55,
    minima: 55,
    blFee: 35,
    transitTime: "30",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "3",
    code: "0050/2135",
    originCountry: "CHINA",
    origin: "NINGBO",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 50,
    tarifaWM11to15: 55,
    minima: 55,
    blFee: 35,
    transitTime: "31",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "4",
    code: "0050/2074",
    originCountry: "CHINA",
    origin: "TIANJIN",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 55,
    tarifaWM11to15: 60,
    minima: 60,
    blFee: 35,
    transitTime: "33",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "5",
    code: "0050/2134",
    originCountry: "SOUTH KOREA",
    origin: "BUSAN",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 45,
    tarifaWM11to15: 50,
    minima: 50,
    blFee: 35,
    transitTime: "28",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "6",
    code: "0050/2108",
    originCountry: "TAIWAN",
    origin: "KEELUNG",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 55,
    tarifaWM11to15: 60,
    minima: 60,
    blFee: 35,
    transitTime: "33",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "7",
    code: "0050/ 2074",
    originCountry: "CHINA",
    origin: "QINGDAO",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 55,
    tarifaWM11to15: 60,
    minima: 60,
    blFee: 35,
    transitTime: "35",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "8",
    code: "0050/2025",
    originCountry: "CHINA",
    origin: "SHENZHEN",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 50,
    tarifaWM11to15: 55,
    minima: 55,
    blFee: 35,
    transitTime: "30",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "9",
    code: "0050/2128",
    originCountry: "INDIA",
    origin: "NHAVA SHEVA",
    destinationCountry: "COLOMBIA",
    destination: "Buenaventura",
    currency: "USD",
    tarifaWM1to10: 50,
    tarifaWM11to15: 55,
    minima: 55,
    blFee: 35,
    transitTime: "55",
    frequency: "SEMANAL",
    route: "",
    validity: "15/08/2025 al 31/08/2025",
  },
{
  id: "10",
  code: "0050/2023",
  originCountry: "CHINA",
  origin: "Shantou",
  destinationCountry: "COLOMBIA",
  destination: "Buenaventura",
  currency: "USD",
  tarifaWM1to10: 70,
  tarifaWM11to15: 75,
  minima: 75,
  blFee: 35,
  transitTime: "35",
  frequency: "SEMANAL",
  route: "",
  validity: "15/08/2025 al 31/08/2025",
},
{
  id: "C1",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "NINGBO",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 120,
    tarifaWM11to15: 120,
    minima: 120,
    blFee: 35,
    transitTime: "39",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C2",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "SHANGHAI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 130,
    tarifaWM11to15: 130,
    minima: 130,
    blFee: 35,
    transitTime: "37",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C3",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "SHENZHEN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 117,
    tarifaWM11to15: 117,
    minima: 117,
    blFee: 35,
    transitTime: "42",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C4",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "SHEKOU",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 117,
    tarifaWM11to15: 117,
    minima: 117,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C5",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "YANTIAN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 117,
    tarifaWM11to15: 117,
    minima: 117,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C6",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "HONG KONG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 140,
    tarifaWM11to15: 140,
    minima: 140,
    blFee: 35,
    transitTime: "37",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C7",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "QINGDAO",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 110,
    tarifaWM11to15: 110,
    minima: 110,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C8",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "XIAMEN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 137,
    tarifaWM11to15: 137,
    minima: 137,
    blFee: 35,
    transitTime: "50",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C9",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "Guangzhou ( Jiaxing )",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 145,
    tarifaWM11to15: 145,
    minima: 145,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C10",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "HUANGPU",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 145,
    tarifaWM11to15: 145,
    minima: 145,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C11",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "JIANGMEN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 135,
    tarifaWM11to15: 135,
    minima: 135,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C12",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "SHUNDE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 140,
    tarifaWM11to15: 140,
    minima: 140,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C13",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "SHANTOU",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 154,
    tarifaWM11to15: 154,
    minima: 154,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C14",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "FOSHAN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 140,
    tarifaWM11to15: 140,
    minima: 140,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C15",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "FUZHOU",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 155,
    tarifaWM11to15: 155,
    minima: 155,
    blFee: 35,
    transitTime: "47",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C16",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "ZHONGSHAN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 135,
    tarifaWM11to15: 135,
    minima: 135,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C17",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "ZHUHAI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 135,
    tarifaWM11to15: 135,
    minima: 135,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C18",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "DALIAN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 164,
    tarifaWM11to15: 164,
    minima: 164,
    blFee: 35,
    transitTime: "48",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C19",
    code: "0050/0050",
    originCountry: "CHINA",
    origin: "Tianjin ( Xingang )",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 125,
    tarifaWM11to15: 125,
    minima: 125,
    blFee: 35,
    transitTime: "47",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C20",
    code: "0050/0050",
    originCountry: "SOUTH KOREA",
    origin: "BUSAN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 105,
    tarifaWM11to15: 105,
    minima: 105,
    blFee: 35,
    transitTime: "37",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C21",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "NHAVA SHEVA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 135,
    tarifaWM11to15: 135,
    minima: 135,
    blFee: 35,
    transitTime: "64",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C22",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "NEW DELHI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 170,
    tarifaWM11to15: 170,
    minima: 170,
    blFee: 35,
    transitTime: "69",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C23",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "BANGALORE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 170,
    tarifaWM11to15: 170,
    minima: 170,
    blFee: 35,
    transitTime: "69",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C24",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "MUMBAI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 135,
    tarifaWM11to15: 135,
    minima: 135,
    blFee: 35,
    transitTime: "69",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C25",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "CHENNAI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 185,
    tarifaWM11to15: 185,
    minima: 185,
    blFee: 35,
    transitTime: "62",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C26",
    code: "0050/0050",
    originCountry: "INDIA",
    origin: "COCHIN",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 250,
    tarifaWM11to15: 250,
    minima: 250,
    blFee: 35,
    transitTime: "62",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C27",
    code: "0050/0050",
    originCountry: "INDONESIA",
    origin: "JAKARTA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 145,
    tarifaWM11to15: 145,
    minima: 145,
    blFee: 35,
    transitTime: "47",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C28",
    code: "0050/0050",
    originCountry: "INDONESIA",
    origin: "SEMARANG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 202,
    tarifaWM11to15: 202,
    minima: 202,
    blFee: 35,
    transitTime: "51",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C29",
    code: "0050/0050",
    originCountry: "INDONESIA",
    origin: "SURABAYA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 202,
    tarifaWM11to15: 202,
    minima: 202,
    blFee: 35,
    transitTime: "53",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C30",
    code: "0050/0050",
    originCountry: "THAILAND",
    origin: "BANGKOK",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 158,
    tarifaWM11to15: 158,
    minima: 158,
    blFee: 35,
    transitTime: "42",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C31",
    code: "0050/0050",
    originCountry: "JAPAN",
    origin: "TOKYO",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 160,
    tarifaWM11to15: 160,
    minima: 160,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C32",
    code: "0050/0050",
    originCountry: "JAPAN",
    origin: "YOKOHAMA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 160,
    tarifaWM11to15: 160,
    minima: 160,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C33",
    code: "0050/0050",
    originCountry: "JAPAN",
    origin: "KOBE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 163,
    tarifaWM11to15: 163,
    minima: 163,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C34",
    code: "0050/0050",
    originCountry: "JAPAN",
    origin: "NAGOYA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 163,
    tarifaWM11to15: 163,
    minima: 163,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C35",
    code: "0050/0050",
    originCountry: "JAPAN",
    origin: "OSAKA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 163,
    tarifaWM11to15: 163,
    minima: 163,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C36",
    code: "0050/0050",
    originCountry: "TAIWAN",
    origin: "KEELUNG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 150,
    tarifaWM11to15: 150,
    minima: 150,
    blFee: 35,
    transitTime: "40",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C37",
    code: "0050/0050",
    originCountry: "TAIWAN",
    origin: "KAOHSIUNG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 150,
    tarifaWM11to15: 150,
    minima: 150,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C38",
    code: "0050/0050",
    originCountry: "SINGAPORE",
    origin: "SINGAPORE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 140,
    tarifaWM11to15: 140,
    minima: 140,
    blFee: 35,
    transitTime: "42",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C39",
    code: "0050/0050",
    originCountry: "VIETNAM",
    origin: "HO CHI MINH",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 145,
    tarifaWM11to15: 145,
    minima: 145,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C40",
    code: "0050/0050",
    originCountry: "VIETNAM",
    origin: "HAIPHONG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 145,
    tarifaWM11to15: 145,
    minima: 145,
    blFee: 35,
    transitTime: "44",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C41",
    code: "0050/0050",
    originCountry: "PHILIPPINES",
    origin: "MANILA",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 140,
    tarifaWM11to15: 140,
    minima: 140,
    blFee: 35,
    transitTime: "45",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C42",
    code: "0050/0050",
    originCountry: "PHILIPPINES",
    origin: "CEBU",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 215,
    tarifaWM11to15: 215,
    minima: 215,
    blFee: 35,
    transitTime: "59",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C43",
    code: "0050/0050",
    originCountry: "CAMBODIA",
    origin: "SIHANOUKVILLE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 180,
    tarifaWM11to15: 180,
    minima: 180,
    blFee: 35,
    transitTime: "53",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C44",
    code: "0050/0050",
    originCountry: "MALAYSIA",
    origin: "PORT KELANG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 180,
    tarifaWM11to15: 180,
    minima: 180,
    blFee: 35,
    transitTime: "51",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C45",
    code: "0050/0050",
    originCountry: "MALAYSIA",
    origin: "PASIR GUDANG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 195,
    tarifaWM11to15: 195,
    minima: 195,
    blFee: 35,
    transitTime: "51",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C46",
    code: "0050/0050",
    originCountry: "MALAYSIA",
    origin: "PENANG",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 180,
    tarifaWM11to15: 180,
    minima: 180,
    blFee: 35,
    transitTime: "51",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C47",
    code: "0050/0050",
    originCountry: "SRI LANKA",
    origin: "COLOMBO",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 191,
    tarifaWM11to15: 191,
    minima: 191,
    blFee: 35,
    transitTime: "56",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C48",
    code: "0050/0050",
    originCountry: "PAKISTAN",
    origin: "KARACHI",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 175,
    tarifaWM11to15: 175,
    minima: 175,
    blFee: 35,
    transitTime: "63",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C49",
    code: "0050/0050",
    originCountry: "BANGLADESH",
    origin: "Chittagong/Chattogram",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 200,
    tarifaWM11to15: 200,
    minima: 200,
    blFee: 35,
    transitTime: "65",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C50",
    code: "0050/0050",
    originCountry: "AUSTRALIA",
    origin: "BRISBANE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 195,
    tarifaWM11to15: 195,
    minima: 195,
    blFee: 35,
    transitTime: "62",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C51",
    code: "0050/0050",
    originCountry: "AUSTRALIA",
    origin: "MELBOURNE",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 195,
    tarifaWM11to15: 195,
    minima: 195,
    blFee: 35,
    transitTime: "63",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  },
  {
    id: "C52",
    code: "0050/0050",
    originCountry: "AUSTRALIA",
    origin: "SYDNEY",
    destinationCountry: "COLOMBIA",
    destination: "Cartagena",
    currency: "USD",
    tarifaWM1to10: 195,
    tarifaWM11to15: 195,
    minima: 195,
    blFee: 35,
    transitTime: "65",
    frequency: "SEMANAL",
    route: "VIA PANAMA",
    validity: "15/08/2025 al 31/08/2025",
  }
]

// Exported utility functions
export const calculateTotalVolumeFromPackages = (packages: LCLPackage[]): number => {
  if (!packages || packages.length === 0) return 0
  
  return packages.reduce((total, pkg) => {
    const length = parseFloat(pkg.length) || 0
    const width = parseFloat(pkg.width) || 0
    const height = parseFloat(pkg.height) || 0
    
    // Convert from cm to meters, then calculate volume in m³
    const volumeM3 = (length / 100) * (width / 100) * (height / 100)
    return total + volumeM3
  }, 0)
}

export const calculateTotalWeightFromPackages = (packages: LCLPackage[]): number => {
  if (!packages || packages.length === 0) return 0
  
  return packages.reduce((total, pkg) => {
    const weight = parseFloat(pkg.weight) || 0
    return total + weight
  }, 0)
}

// Calculate chargeable weight/measure for LCL (W/M - Weight or Measurement)
// Returns the result in CBM (cubic meters)
export const calculateLCLChargeableWM = (actualWeight: number, volume: number): number => {
  const weightInCBM = actualWeight / 1000 // LCL conversion: 1000 kg = 1 CBM
  return Math.max(weightInCBM, volume) // Return the greater value in CBM
}

export const calculateWMRateForRate = (
  rate: LCLRate, 
  actualWeight: number,
  totalVolume: number, 
  insurance?: boolean, 
  insuranceValue?: string
): RateCalculation | null => {
  // Calculate chargeable W/M (Weight or Measurement)
  const chargeableWM = calculateLCLChargeableWM(actualWeight, totalVolume)
  
  // Calculate insurance cost
  const insuranceCost = insurance && insuranceValue ? parseFloat(insuranceValue) * 0.0035 : 0
  
  // Check if this rate uses range-based pricing or single rate
  if (rate.tarifaWM1to10 !== undefined && rate.tarifaWM11to15 !== undefined) {
    // Range-based pricing (1-10 CBM and 11-15 CBM)
    // Note: For range-based pricing, we still use volume (CBM) for rate determination
    // but the chargeable amount is based on W/M
    let applicableRate: number
    
    if (totalVolume <= 10) {
      // Use 1-10 CBM rate
      applicableRate = rate.tarifaWM1to10
    } else if (totalVolume <= 15) {
      // Use 11-15 CBM rate
      applicableRate = rate.tarifaWM11to15
    } else {
      // Volume exceeds 15 CBM - rate not applicable
      return null
    }
    
    // Calculate freight cost with chargeable W/M and applicable rate
    const freightCost = chargeableWM * applicableRate
    const baseCost = Math.max(freightCost, rate.minima) + rate.blFee
    const finalCost = baseCost + insuranceCost
    
    return {
      wmValue: chargeableWM,
      freightCost,
      finalCost,
      baseCost,
      insuranceCost,
      isMinimumApplied: Math.max(freightCost, rate.minima) === rate.minima,
      applicableRate,
      rateRange: totalVolume <= 10 ? "1-10 CBM" : "11-15 CBM"
    }
  } else if (rate.tarifaWM !== undefined) {
    // Single rate structure - use chargeable W/M
    const wmValue = chargeableWM
    const freightCost = wmValue * rate.tarifaWM
    const baseCost = Math.max(freightCost, rate.minima) + rate.blFee
    const finalCost = baseCost + insuranceCost
    
    return {
      wmValue,
      freightCost,
      finalCost,
      baseCost,
      insuranceCost,
      isMinimumApplied: Math.max(freightCost, rate.minima) === rate.minima,
      applicableRate: rate.tarifaWM,
      rateRange: null
    }
  }
  
  return null
}

export const getFilteredLCLRates = (
  selectedOrigin: string, 
  selectedDestination: string, 
  actualWeight: number,
  totalVolume: number, 
  insurance?: boolean, 
  insuranceValue?: string
): LCLRate[] => {
  if (!selectedOrigin || !selectedDestination) return []
  
  const filtered = lclRates.filter(rate => 
    rate.origin === selectedOrigin && rate.destination === selectedDestination
  )
  
  // Filter out rates that are not applicable for the current volume and sort by calculated final cost
  const applicableRates = filtered.filter(rate => {
    const calculation = calculateWMRateForRate(rate, actualWeight, totalVolume, insurance, insuranceValue)
    return calculation !== null
  })
  
  // Sort by final cost
  applicableRates.sort((rateA, rateB) => {
    const calcA = calculateWMRateForRate(rateA, actualWeight, totalVolume, insurance, insuranceValue)
    const calcB = calculateWMRateForRate(rateB, actualWeight, totalVolume, insurance, insuranceValue)
    return calcA!.finalCost - calcB!.finalCost
  })
  
  return applicableRates
}

export const getLCLOrigins = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.origin))].sort()
}

export const getLCLDestinations = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.destination))].sort()
}

// New helper functions for countries
const getLCLOutboundOriginCountries = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.originCountry))].sort()
}

const getLCLOutboundDestinationCountries = (): string[] => {
  return [...new Set(lclRates.map(rate => rate.destinationCountry))].sort()
}

export const LCLCalculator: React.FC<LCLCalculatorProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  onOriginChange,
  onDestinationChange,
}) => {
  const translations = {
    en: {
      title: "LCL Calculator",
      originCountry: "Origin Country",
      destinationCountry: "Destination Country",
      origin: "Origin Port",
      destination: "Destination Port",
      selectOriginCountry: "Select origin country",
      selectDestinationCountry: "Select destination country",
      selectOrigin: "Select origin port",
      selectDestination: "Select destination port",
    },
    es: {
      title: "Calculadora LCL",
      originCountry: "País de Origen",
      destinationCountry: "País de Destino",
      origin: "Puerto de Origen",
      destination: "Puerto de Destino", 
      selectOriginCountry: "Seleccionar país de origen",
      selectDestinationCountry: "Seleccionar país de destino",
      selectOrigin: "Seleccionar puerto de origen",
      selectDestination: "Seleccionar puerto de destino",
    }
  }

  const T = translations[language]

  // Local state for new country selects
  const [selectedOriginCountry, setSelectedOriginCountry] = useState<string>("")
  const [selectedDestinationCountry, setSelectedDestinationCountry] = useState<string>("")

  // All countries
  const originCountries = useMemo(() => getLCLOutboundOriginCountries(), [])
  const destinationCountries = useMemo(() => getLCLOutboundDestinationCountries(), [])

  // Filter ports based on selected countries
  const origins = useMemo(() => {
    let list = lclRates
    if (selectedOriginCountry) list = list.filter(r => r.originCountry === selectedOriginCountry)
    return [...new Set(list.map(r => r.origin))].sort()
  }, [selectedOriginCountry])

  const destinations = useMemo(() => {
    let list = lclRates
    if (selectedDestinationCountry) list = list.filter(r => r.destinationCountry === selectedDestinationCountry)
    return [...new Set(list.map(r => r.destination))].sort()
  }, [selectedDestinationCountry])

  // Reset port selection if it becomes invalid after country change
  useEffect(() => {
    if (selectedOrigin && !origins.includes(selectedOrigin)) {
      onOriginChange("")
    }
  }, [selectedOriginCountry, origins, selectedOrigin, onOriginChange])

  useEffect(() => {
    if (selectedDestination && !destinations.includes(selectedDestination)) {
      onDestinationChange("")
    }
  }, [selectedDestinationCountry, destinations, selectedDestination, onDestinationChange])

  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Package className="w-5 h-5 text-[#1C89BB]" />
          {T.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        {/* Country Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.originCountry}
            </label>
            <Select value={selectedOriginCountry} onValueChange={setSelectedOriginCountry}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectOriginCountry} />
              </SelectTrigger>
              <SelectContent>
                {originCountries.map(country => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.destinationCountry}
            </label>
            <Select value={selectedDestinationCountry} onValueChange={setSelectedDestinationCountry}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectDestinationCountry} />
              </SelectTrigger>
              <SelectContent>
                {destinationCountries.map(country => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Origin and Destination Port Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.origin} *
            </label>
            <Select value={selectedOrigin} onValueChange={onOriginChange}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectOrigin} />
              </SelectTrigger>
              <SelectContent>
                {origins.map((origin) => (
                  <SelectItem key={origin} value={origin}>
                    {origin}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              {T.destination} *
            </label>
            <Select value={selectedDestination} onValueChange={onDestinationChange}>
              <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                <SelectValue placeholder={T.selectDestination} />
              </SelectTrigger>
              <SelectContent>
                {destinations.map((destination) => (
                  <SelectItem key={destination} value={destination}>
                    {destination}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
