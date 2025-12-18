"use client"
import React, { useMemo, useState, useEffect } from "react"
import { Ship } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FCLRate {
  id: string
  origin: string
  originDetails?: string
  destination: string
  carrier: string
  currency: string
  rate20: number
  rate40: number
  rate40HQ: number
  validFrom: string
  validTo: string
  freeTime: string
  notes?: string
}

interface FCLCalculatorProps {
  language: "en" | "es"
  selectedOrigin: string
  selectedDestination: string
  containerType: "20" | "40" | "40HQ"
  showResults?: boolean
  onOriginChange: (value: string) => void
  onDestinationChange: (value: string) => void
  onContainerTypeChange: (value: "20" | "40" | "40HQ") => void
  // Insurance props
  insurance?: boolean
  insuranceValue?: string
}

// FCL rates data based on your Excel data
const fclRates: FCLRate[] = [
  {
    id: "1",
    origin: "MUNDRA",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 2890,
    rate40: 3230,
    rate40HQ: 3230,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "2",
    origin: "MUNDRA",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 3190,
    rate40: 3530,
    rate40HQ: 3530,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "3",
    origin: "MUNDRA",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 1585,
    rate40: 2000,
    rate40HQ: 2000,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "20 days for dry, 14 days for nor",
    notes: "2023 Q4: Free drop off for 40'HC at Cali; Drop off fee usd400/40'GP at Cali/Medellin/Bogota; Drop off fee usd100/40'HC at Bogota/Medellin; Drop off fee usd200/20'GP at Medellin/Bogota/Cali. (NOR is not allowed to drop off at Bogota, Cali and Medellin.)"
  },
  {
    id: "4",
    origin: "MUNDRA",
    destination: "BUENAVENTURA",
    carrier: "PIL",
    currency: "USD",
    rate20: 1914,
    rate40: 2578,
    rate40HQ: 2578,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "standard free time (18 days, need to apply case by case)"
  },
  {
    id: "5",
    origin: "NAGOYA",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5590,
    rate40: 5630,
    rate40HQ: 5630,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "6",
    origin: "NAGOYA",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5890,
    rate40: 5930,
    rate40HQ: 5930,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "7",
    origin: "NHAVA SHEVA",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 2890,
    rate40: 3230,
    rate40HQ: 3230,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "8",
    origin: "NHAVA SHEVA",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 3190,
    rate40: 3530,
    rate40HQ: 3530,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "9",
    origin: "NHAVA SHEVA",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 1585,
    rate40: 2000,
    rate40HQ: 2000,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "20 days for dry, 14 days for nor",
    notes: "2023 Q4: Free drop off for 40'HC at Cali; Drop off fee usd400/40'GP at Cali/Medellin/Bogota; Drop off fee usd100/40'HC at Bogota/Medellin; Drop off fee usd200/20'GP at Medellin/Bogota/Cali. (NOR is not allowed to drop off at Bogota, Cali and Medellin.)"
  },
  {
    id: "10",
    origin: "NHAVA SHEVA",
    destination: "BUENAVENTURA",
    carrier: "PIL",
    currency: "USD",
    rate20: 1585,
    rate40: 2000,
    rate40HQ: 2000,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "standard free time (18 days, need to apply case by case)"
  },
  {
    id: "11",
    origin: "NINGBO",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5290,
    rate40: 5330,
    rate40HQ: 5330,
    validFrom: "26-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "12",
    origin: "NINGBO",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5590,
    rate40: 5630,
    rate40HQ: 5630,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "13",
    origin: "NINGBO",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2300,
    rate40: 3150,
    rate40HQ: 3150,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "20 days for dry, 14 days for nor",
    notes: "2023 Q4: Free drop off for 40'HC at Cali; Drop off fee usd400/40'GP at Cali/Medellin/Bogota; Drop off fee usd100/40'HC at Bogota/Medellin; Drop off fee usd200/20'GP at Medellin/Bogota/Cali. (NOR is not allowed to drop off at Bogota, Cali and Medellin.)"
  },
  {
    id: "14",
    origin: "NINGBO",
    destination: "CARTAGENA",
    carrier: "OOCL",
    currency: "USD",
    rate20: 3950,
    rate40: 3950,
    rate40HQ: 3950,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 18 DRY",
    notes: "ISPS USD15/BOX"
  },
  {
    id: "15",
    origin: "NINGBO",
    destination: "BUENAVENTURA",
    carrier: "YML",
    currency: "USD",
    rate20: 2100,
    rate40: 2350,
    rate40HQ: 2350,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 21",
    notes: "OWS: >18 TON USD150 >21 TON USD200 / ISPS USD15/BOX"
  },
  {
    id: "16",
    origin: "SHANGHAI",
    destination: "BUENAVENTURA",
    carrier: "MSC",
    currency: "USD",
    rate20: 2250,
    rate40: 2550,
    rate40HQ: 2550,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 14",
    notes: "ISPS USD15/BOX/OWS: WAIVED"
  },
  {
    id: "17",
    origin: "SHANGHAI",
    destination: "CARTAGENA",
    carrier: "MSC",
    currency: "USD",
    rate20: 3250,
    rate40: 3750,
    rate40HQ: 3750,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 14",
    notes: "ISPS USD15/BOX/OWS: WAIVED"
  },
  {
    id: "18",
    origin: "SHANGHAI",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2000,
    rate40: 2350,
    rate40HQ: 2350,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 20",
    notes: "ISPS USD15/BOX/TON USD150 >21 TON USD200"
  },
  {
    id: "19",
    origin: "SHANGHAI",
    destination: "CARTAGENA",
    carrier: "ONE",
    currency: "USD",
    rate20: 3450,
    rate40: 3950,
    rate40HQ: 3950,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 12",
    notes: "ISPS USD15/BOX/TON USD150 >21 TON USD200"
  },
  {
    id: "20",
    origin: "QINGDAO",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2000,
    rate40: 2350,
    rate40HQ: 2350,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 20",
    notes: "ISPS USD15/BOX/TON USD150 >21 TON USD200"
  },
  {
    id: "21",
    origin: "QINGDAO",
    destination: "CARTAGENA",
    carrier: "ONE",
    currency: "USD",
    rate20: 3450,
    rate40: 3950,
    rate40HQ: 3950,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 12",
    notes: "ISPS USD15/BOX/TON USD150 >21 TON USD200"
  },
  {
    id: "22",
    origin: "SHENZHEN",
    destination: "BUENAVENTURA",
    carrier: "MSC",
    currency: "USD",
    rate20: 2250,
    rate40: 2550,
    rate40HQ: 2550,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 14",
    notes: "ISPS USD15/BOX/OWS: WAIVED"
  },
  {
    id: "23",
    origin: "SHENZHEN",
    destination: "CARTAGENA",
    carrier: "MSC",
    currency: "USD",
    rate20: 3250,
    rate40: 3750,
    rate40HQ: 3750,
    validFrom: "22-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "FREE DAYS 14",
    notes: "ISPS USD15/BOX/OWS: WAIVED"
  },
  {
    id: "24",
    origin: "BANGKOK",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 3390,
    rate40: 3830,
    rate40HQ: 3830,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "25",
    origin: "BANGKOK",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 3690,
    rate40: 4130,
    rate40HQ: 4130,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "26",
    origin: "BANGKOK",
    destination: "BUENAVENTURA",
    carrier: "HMM",
    currency: "USD",
    rate20: 2400,
    rate40: 2650,
    rate40HQ: 2650,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "14~21 days detention (subject to HQs final approval)"
  },
  {
    id: "27",
    origin: "BANGKOK",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2000,
    rate40: 2700,
    rate40HQ: 2700,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "20 days for dry, 14 days for nor",
    notes: "2023 Q4: Free drop off for 40'HC at Cali; Drop off fee usd400/40'GP at Cali/Medellin/Bogota; Drop off fee usd100/40'HC at Bogota/Medellin; Drop off fee usd200/20'GP at Medellin/Bogota/Cali. (NOR is not allowed to drop off at Bogota, Cali and Medellin.)"
  },
  {
    id: "28",
    origin: "BANGKOK",
    destination: "BUENAVENTURA",
    carrier: "PIL",
    currency: "USD",
    rate20: 2202,
    rate40: 2654,
    rate40HQ: 2654,
    validFrom: "15-May-25",
    validTo: "31-May-25",
    freeTime: "standard free time (18 days, need to apply case by case)"
  },
  {
    id: "29",
    origin: "BUSAN",
    destination: "BUENAVENTURA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5290,
    rate40: 5330,
    rate40HQ: 5330,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  {
    id: "30",
    origin: "BUSAN",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 5590,
    rate40: 5630,
    rate40HQ: 5630,
    validFrom: "22-May-25",
    validTo: "31-May-25",
    freeTime: "21 days in 2025"
  },
  // Brazilian ports to Colombian destinations
  {
    id: "31",
    origin: "SANTOS",
    destination: "CARTAGENA",
    carrier: "HPL",
    currency: "USD",
    rate20: 4065,
    rate40: 4065,
    rate40HQ: 4065,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "9 days"
  },
  {
    id: "32",
    origin: "SANTOS",
    destination: "BUENAVENTURA",
    carrier: "HPL",
    currency: "USD",
    rate20: 2821,
    rate40: 2827,
    rate40HQ: 2827,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "9 days"
  },
  {
    id: "33",
    origin: "PARANAGUA",
    destination: "CARTAGENA",
    carrier: "HPL",
    currency: "USD",
    rate20: 4065,
    rate40: 4065,
    rate40HQ: 4065,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "9 days"
  },
  {
    id: "34",
    origin: "ITAPOA",
    destination: "BUENAVENTURA",
    carrier: "HPL",
    currency: "USD",
    rate20: 5030,
    rate40: 5195,
    rate40HQ: 5195,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "9 days"
  },
  {
    id: "35",
    origin: "PARANAGUA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2750,
    rate40: 3050,
    rate40HQ: 3050,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "36",
    origin: "SANTOS",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2755,
    rate40: 3055,
    rate40HQ: 3055,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "37",
    origin: "RIO GRANDE",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2750,
    rate40: 3050,
    rate40HQ: 3050,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "38",
    origin: "ITAPOA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2750,
    rate40: 3050,
    rate40HQ: 3050,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "39",
    origin: "SANTOS",
    destination: "CARTAGENA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4264,
    rate40: 4264,
    rate40HQ: 4264,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "40",
    origin: "SANTOS",
    destination: "BUENAVENTURA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4364,
    rate40: 4364,
    rate40HQ: 4364,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "41",
    origin: "RIO GRANDE",
    destination: "CARTAGENA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4964,
    rate40: 5364,
    rate40HQ: 5364,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "42",
    origin: "RIO GRANDE",
    destination: "BUENAVENTURA",
    carrier: "CMA",
    currency: "USD",
    rate20: 5064,
    rate40: 5464,
    rate40HQ: 5464,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "43",
    origin: "IMBITUBA",
    destination: "CARTAGENA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4264,
    rate40: 4264,
    rate40HQ: 4264,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "44",
    origin: "IMBITUBA",
    destination: "BUENAVENTURA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4364,
    rate40: 4364,
    rate40HQ: 4364,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "45",
    origin: "PARANAGUA",
    destination: "CARTAGENA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4414,
    rate40: 4414,
    rate40HQ: 4414,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  {
    id: "46",
    origin: "PARANAGUA",
    destination: "BUENAVENTURA",
    carrier: "CMA",
    currency: "USD",
    rate20: 4514,
    rate40: 4514,
    rate40HQ: 4514,
    validFrom: "17-Feb-25",
    validTo: "15-Mar-25",
    freeTime: "10 days"
  },
  // Mexican ports to Colombian destinations
  {
    id: "47",
    origin: "MANZANILLO",
    destination: "BUENAVENTURA",
    carrier: "HPL",
    currency: "USD",
    rate20: 470,
    rate40: 570,
    rate40HQ: 570,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "7 days origin merchant, 10 days origin carrier, 9 days destination"
  },
  {
    id: "48",
    origin: "MANZANILLO",
    destination: "BUENAVENTURA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 441,
    rate40: 556,
    rate40HQ: 556,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "21 days origin, 10 days destination"
  },
  {
    id: "49",
    origin: "MANZANILLO",
    destination: "BUENAVENTURA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 1130,
    rate40: 1243,
    rate40HQ: 1243,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "15 days origin, 10 days destination",
    notes: "Via Balboa"
  },
  {
    id: "50",
    origin: "MANZANILLO",
    destination: "BUENAVENTURA",
    carrier: "EVERGREEN",
    currency: "USD",
    rate20: 580,
    rate40: 705,
    rate40HQ: 705,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "21 days origin, 21 days destination"
  },
  {
    id: "51",
    origin: "VERACRUZ",
    destination: "CARTAGENA",
    carrier: "HPL",
    currency: "USD",
    rate20: 470,
    rate40: 720,
    rate40HQ: 720,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "7 days origin merchant, 10 days origin carrier, 9 days destination"
  },
  {
    id: "52",
    origin: "VERACRUZ",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 591,
    rate40: 756,
    rate40HQ: 756,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "21 days origin, 10 days destination",
    notes: "Via Kingston"
  },
  {
    id: "53",
    origin: "VERACRUZ",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 659,
    rate40: 682,
    rate40HQ: 682,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "10 days destination"
  },
  {
    id: "54",
    origin: "ALTAMIRA",
    destination: "CARTAGENA",
    carrier: "HPL",
    currency: "USD",
    rate20: 655,
    rate40: 720,
    rate40HQ: 720,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "7 days origin merchant, 10 days origin carrier, 9 days destination"
  },
  {
    id: "55",
    origin: "ALTAMIRA",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 691,
    rate40: 856,
    rate40HQ: 856,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "21 days origin, 10 days destination",
    notes: "Via Kingston"
  },
  {
    id: "56",
    origin: "ALTAMIRA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 526,
    rate40: 661,
    rate40HQ: 661,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "10 days destination"
  },
  {
    id: "57",
    origin: "MANZANILLO",
    destination: "CARTAGENA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 620,
    rate40: 720,
    rate40HQ: 720,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "17 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  {
    id: "58",
    origin: "MANZANILLO",
    destination: "CARTAGENA",
    carrier: "SHIPLILLY",
    currency: "USD",
    rate20: 620,
    rate40: 620,
    rate40HQ: 620,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "18 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  {
    id: "59",
    origin: "MANZANILLO",
    destination: "BARRANQUILLA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 695,
    rate40: 870,
    rate40HQ: 870,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "17 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  {
    id: "60",
    origin: "MANZANILLO",
    destination: "BARRANQUILLA",
    carrier: "SEALAND",
    currency: "USD",
    rate20: 1250,
    rate40: 1390,
    rate40HQ: 1390,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "17 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  {
    id: "61",
    origin: "MANZANILLO",
    destination: "BUENAVENTURA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 870,
    rate40: 1020,
    rate40HQ: 1020,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "17 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  {
    id: "62",
    origin: "BALBOA",
    destination: "BUENAVENTURA",
    carrier: "COSCO",
    currency: "USD",
    rate20: 520,
    rate40: 720,
    rate40HQ: 720,
    validFrom: "1-Feb-25",
    validTo: "28-Feb-25",
    freeTime: "17 days",
    notes: "Manejo Anker $75 + Gastos Portuarios: $60 / cntr + Doc: $60 / BL"
  },
  // Additional Brazilian ports with MAERSK
  {
    id: "63",
    origin: "ITAPOA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "64",
    origin: "MANAUS",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "65",
    origin: "PARANAGUA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "66",
    origin: "PECEM",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2660,
    rate40: 2960,
    rate40HQ: 2960,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "67",
    origin: "RIO DE JANEIRO",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "68",
    origin: "RIO GRANDE",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "69",
    origin: "SALVADOR",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2760,
    rate40: 3060,
    rate40HQ: 3060,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "70",
    origin: "SANTOS",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "71",
    origin: "SUAPE",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2660,
    rate40: 2960,
    rate40HQ: 2960,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "72",
    origin: "VILA DO CONDE",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 2460,
    rate40: 2760,
    rate40HQ: 2760,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "18 days"
  },
  {
    id: "73",
    origin: "VITORIA",
    destination: "CARTAGENA",
    carrier: "MAERSK",
    currency: "USD",
    rate20: 7460,
    rate40: 7760,
    rate40HQ: 7760,
    validFrom: "01-Apr-25",
    validTo: "30-Apr-25",
    freeTime: "18 days"
  },
  // Peruvian ports (CALLAO) to Colombian destinations
  {
    id: "74",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "HAPAG LLOYD",
    currency: "USD",
    rate20: 1331,
    rate40: 1732,
    rate40HQ: 1732,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "5 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "75",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "MSC",
    currency: "USD",
    rate20: 954,
    rate40: 1137,
    rate40HQ: 1137,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "9 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "76",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "MSK SPOT",
    currency: "USD",
    rate20: 1055,
    rate40: 0,
    rate40HQ: 0,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "10 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo. NIL for 40'"
  },
  {
    id: "77",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "CMA SPOT",
    currency: "USD",
    rate20: 1015,
    rate40: 1810,
    rate40HQ: 1810,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "10 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "78",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "ONE SPOT",
    currency: "USD",
    rate20: 1189,
    rate40: 1189,
    rate40HQ: 1189,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "15 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "79",
    origin: "CALLAO",
    destination: "BUENAVENTURA",
    carrier: "ONE",
    currency: "USD",
    rate20: 1600,
    rate40: 1570,
    rate40HQ: 1570,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "15 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "80",
    origin: "CALLAO",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2376,
    rate40: 2377,
    rate40HQ: 2377,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "5 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "81",
    origin: "CALLAO",
    destination: "CARTAGENA",
    carrier: "MSC",
    currency: "USD",
    rate20: 3424,
    rate40: 4487,
    rate40HQ: 4487,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "9 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "82",
    origin: "CALLAO",
    destination: "CARTAGENA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2290,
    rate40: 2340,
    rate40HQ: 2340,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "5 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "83",
    origin: "CALLAO",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2920,
    rate40: 3590,
    rate40HQ: 3590,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "5 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  {
    id: "84",
    origin: "CALLAO",
    destination: "BARRANQUILLA",
    carrier: "ONE",
    currency: "USD",
    rate20: 2650,
    rate40: 2750,
    rate40HQ: 2750,
    validFrom: "17-Mar-25",
    validTo: "31-Mar-25",
    freeTime: "5 days destination",
    notes: "Tarifa sujeta a registro y disponibilidad de equipo."
  },
  // Additional Brazilian ports with HAPAG
  {
    id: "85",
    origin: "MANAUS",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4485,
    rate40: 4825,
    rate40HQ: 4825,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "86",
    origin: "MANAUS",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3075,
    rate40: 3735,
    rate40HQ: 3735,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "87",
    origin: "MANAUS",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 5079,
    rate40: 5592,
    rate40HQ: 5592,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "88",
    origin: "NAVEGANTES",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3865,
    rate40: 3865,
    rate40HQ: 3865,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "89",
    origin: "NAVEGANTES",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4459,
    rate40: 4632,
    rate40HQ: 4632,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "90",
    origin: "NAVEGANTES",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "91",
    origin: "PARANAGUA",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3865,
    rate40: 3865,
    rate40HQ: 3865,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "92",
    origin: "PARANAGUA",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4459,
    rate40: 4632,
    rate40HQ: 4632,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "93",
    origin: "PARANAGUA",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "94",
    origin: "PECEM",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4485,
    rate40: 4825,
    rate40HQ: 4825,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "95",
    origin: "PECEM",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 5079,
    rate40: 5592,
    rate40HQ: 5592,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "96",
    origin: "PECEM",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3075,
    rate40: 3735,
    rate40HQ: 3735,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "97",
    origin: "RIO DE JANEIRO",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3865,
    rate40: 3865,
    rate40HQ: 3865,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "98",
    origin: "RIO DE JANEIRO",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4459,
    rate40: 4632,
    rate40HQ: 4632,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "99",
    origin: "RIO DE JANEIRO",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "100",
    origin: "RIO GRANDE",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "101",
    origin: "RIO GRANDE",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3865,
    rate40: 3865,
    rate40HQ: 3865,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "102",
    origin: "RIO GRANDE",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4459,
    rate40: 4632,
    rate40HQ: 4632,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "103",
    origin: "SANTOS",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 3865,
    rate40: 3865,
    rate40HQ: 3865,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "104",
    origin: "SANTOS",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4459,
    rate40: 4632,
    rate40HQ: 4632,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "105",
    origin: "SANTOS",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "106",
    origin: "SUAPE",
    destination: "BARRANQUILLA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4659,
    rate40: 4832,
    rate40HQ: 4832,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "107",
    origin: "SUAPE",
    destination: "CARTAGENA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 4065,
    rate40: 4065,
    rate40HQ: 4065,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  },
  {
    id: "108",
    origin: "SUAPE",
    destination: "BUENAVENTURA",
    carrier: "HAPAG",
    currency: "USD",
    rate20: 2897,
    rate40: 3179,
    rate40HQ: 3179,
    validFrom: "01-May-25",
    validTo: "31-May-25",
    freeTime: "15 days"
  }
]

// Utility functions for FCL calculations - exported for reuse
export const getFCLOrigins = () => {
  const uniqueOrigins = [...new Set(fclRates.map(rate => rate.origin))].sort()
  return uniqueOrigins
}

export const getFCLDestinations = () => {
  const uniqueDestinations = [...new Set(fclRates.map(rate => rate.destination))].sort()
  return uniqueDestinations
}

export const getFilteredFCLRates = (selectedOrigin: string, selectedDestination: string, containerType: "20" | "40" | "40HQ") => {
  if (!selectedOrigin || !selectedDestination) return []
  
  return fclRates.filter(rate => 
    rate.origin === selectedOrigin && rate.destination === selectedDestination
  ).sort((a, b) => {
    // Sort by rate (ascending) for the selected container type
    const rateA = containerType === "20" ? a.rate20 : containerType === "40" ? a.rate40 : a.rate40HQ
    const rateB = containerType === "20" ? b.rate20 : containerType === "40" ? b.rate40 : b.rate40HQ
    return rateA - rateB
  })
}

export const getCurrentRateForFCL = (rate: FCLRate, containerType: "20" | "40" | "40HQ") => {
  switch (containerType) {
    case "20": return rate.rate20
    case "40": return rate.rate40
    case "40HQ": return rate.rate40HQ
    default: return rate.rate20
  }
}

export const getTotalCostForFCL = (rate: FCLRate, containerType: "20" | "40" | "40HQ", insurance: boolean, insuranceValue: string) => {
  const baseRate = getCurrentRateForFCL(rate, containerType)
  const insuranceCost = insurance && insuranceValue ? parseFloat(insuranceValue) * 0.0035 : 0
  return baseRate + insuranceCost
}

export const getInsuranceCostForFCL = (insurance: boolean, insuranceValue: string) => {
  return insurance && insuranceValue ? parseFloat(insuranceValue) * 0.0035 : 0
}

export const FCLCalculator: React.FC<FCLCalculatorProps> = ({
  language,
  selectedOrigin,
  selectedDestination,
  containerType,
  onOriginChange,
  onDestinationChange,
  onContainerTypeChange,
}) => {
  const translations = {
    en: {
      title: "FCL Calculator",
      originCountry: "Origin Country",
      destinationCountry: "Destination Country",
      containerType: "Container Type",
      origin: "Origin Port",
      destination: "Destination Port",
      selectOriginCountry: "Select origin country",
      selectDestinationCountry: "Select destination country",
      selectOrigin: "Select origin port",
      selectDestination: "Select destination port",
    },
    es: {
      title: "Calculadora FCL",
      originCountry: "País de Origen",
      destinationCountry: "País de Destino",
      containerType: "Tipo de Contenedor",
      origin: "Puerto Origen",
      destination: "Puerto Destino",
      selectOriginCountry: "Seleccionar país de origen",
      selectDestinationCountry: "Seleccionar país de destino",
      selectOrigin: "Seleccionar puerto origen",
      selectDestination: "Seleccionar puerto destino",
    }
  }

  const T = translations[language]

  // Map puertos -> países (en mayúsculas)
  const portCountryMap: Record<string, string> = {
    // India
    "MUNDRA": "INDIA",
    "NHAVA SHEVA": "INDIA",
    // Japan
    "NAGOYA": "JAPAN",
    // China
    "NINGBO": "CHINA",
    "SHANGHAI": "CHINA",
    "QINGDAO": "CHINA",
    "SHENZHEN": "CHINA",
    // Thailand
    "BANGKOK": "THAILAND",
    // South Korea
    "BUSAN": "SOUTH KOREA",
    // Mexico
    "MANZANILLO": "MEXICO",
    "VERACRUZ": "MEXICO",
    "ALTAMIRA": "MEXICO",
    // Panama
    "BALBOA": "PANAMA",
    // Brazil
    "SANTOS": "BRAZIL",
    "PARANAGUA": "BRAZIL",
    "ITAPOA": "BRAZIL",
    "RIO GRANDE": "BRAZIL",
    "RIO DE JANEIRO": "BRAZIL",
    "MANAUS": "BRAZIL",
    "PECEM": "BRAZIL",
    "SALVADOR": "BRAZIL",
    "SUAPE": "BRAZIL",
    "VILA DO CONDE": "BRAZIL",
    "VITORIA": "BRAZIL",
    "IMBITUBA": "BRAZIL",
    "NAVEGANTES": "BRAZIL",
    // Peru
    "CALLAO": "PERU",
    // Colombia (destinos)
    "CARTAGENA": "COLOMBIA",
    "BARRANQUILLA": "COLOMBIA",
    "BUENAVENTURA": "COLOMBIA",
  }

  const getPortCountry = (port: string) => portCountryMap[port] || "UNKNOWN"

  // Estados locales para países
  const [originCountry, setOriginCountry] = useState<string>("")
  const [destinationCountry, setDestinationCountry] = useState<string>("")

  // Listas completas
  const allOrigins = useMemo(() => getFCLOrigins(), [])
  const allDestinations = useMemo(() => getFCLDestinations(), [])

  // Países únicos
  const originCountries = useMemo(() => (
    [...new Set(allOrigins.map(getPortCountry))].filter(c => c !== "UNKNOWN").sort()
  ), [allOrigins, getPortCountry])
  const destinationCountries = useMemo(() => (
    [...new Set(allDestinations.map(getPortCountry))].filter(c => c !== "UNKNOWN").sort()
  ), [allDestinations, getPortCountry])

  // Filtrar puertos según país elegido
  const origins = useMemo(() => (
    originCountry ? allOrigins.filter(o => getPortCountry(o) === originCountry) : allOrigins
  ), [allOrigins, originCountry, getPortCountry])
  const destinations = useMemo(() => (
    destinationCountry ? allDestinations.filter(d => getPortCountry(d) === destinationCountry) : allDestinations
  ), [allDestinations, destinationCountry, getPortCountry])

  // Reset si puerto queda inválido tras cambio de país
  useEffect(() => {
    if (selectedOrigin && !origins.includes(selectedOrigin)) onOriginChange("")
  }, [originCountry, origins, selectedOrigin, onOriginChange])
  useEffect(() => {
    if (selectedDestination && !destinations.includes(selectedDestination)) onDestinationChange("")
  }, [destinationCountry, destinations, selectedDestination, onDestinationChange])

  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Ship className="w-5 h-5 text-[#1C89BB]" />
          {T.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-5">
        {/* Countries + Container + Ports */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {/* Origin Country */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{T.originCountry}</label>
              <Select value={originCountry} onValueChange={setOriginCountry}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                  <SelectValue placeholder={T.selectOriginCountry} />
                </SelectTrigger>
                <SelectContent>
                  {originCountries.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          {/* Destination Country */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{T.destinationCountry}</label>
              <Select value={destinationCountry} onValueChange={setDestinationCountry}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                  <SelectValue placeholder={T.selectDestinationCountry} />
                </SelectTrigger>
                <SelectContent>
                  {destinationCountries.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          {/* Container Type */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{T.containerType} *</label>
              <Select value={containerType} onValueChange={onContainerTypeChange}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20">20&apos; GP</SelectItem>
                  <SelectItem value="40">40&apos; GP</SelectItem>
                  <SelectItem value="40HQ">40&apos; HQ</SelectItem>
                </SelectContent>
              </Select>
            </div>
          {/* Origin Port */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{T.origin} *</label>
              <Select value={selectedOrigin} onValueChange={onOriginChange}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                  <SelectValue placeholder={T.selectOrigin} />
                </SelectTrigger>
                <SelectContent>
                  {origins.map(o => (
                    <SelectItem key={o} value={o}>{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          {/* Destination Port */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{T.destination} *</label>
              <Select value={selectedDestination} onValueChange={onDestinationChange}>
                <SelectTrigger className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB]">
                  <SelectValue placeholder={T.selectDestination} />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map(d => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
