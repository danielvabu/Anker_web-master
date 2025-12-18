export interface AirRate {
  id: string
  agent: string
  country: string
  origin: string // AOL (Airport of Loading)
  destination: string // AOD (Airport of Destination)
  currency: string
  airline: string
  minCargoGeneral: number | string // Can be numeric or "SE DEBE VALIDAR POR CASO"
  rate45kg: number | string // (+)45 KG/VOL
  rate100kg: number | string // (+)100 KG/VOL
  rate300kg: number | string // (+)300 KG/VOL
  rate500kg: number | string // (+)500 KG/VOL
  rate1000kg: number | string // (+)1000 KG/VOL
  fsMin: number | string // FS MIN
  fsKgVol: number | string // FS KG/VOL
  frequency: string
  via: string
  transitTime: string
  charges: string // RECARGOS A TENER EN CUENTA EN LA COTIZACION
  additionalCharges: string // RECARGOS ADICIONALES
  validity: string // VIGENCIA
  importantComments: string // COMENTARIOS IMPORTANTES
}

export const airRates: AirRate[] = [
  {
    id: "1",
    agent: "ZIX CORPORATION",
    country: "USA",
    origin: "MIA",
    destination: "MDE",
    currency: "USD",
    airline: "TAMPA",
    minCargoGeneral: 150,
    rate45kg: 1.05,
    rate100kg: 1.05,
    rate300kg: 1.05,
    rate500kg: 1.05,
    rate1000kg: 1.05,
    fsMin: "",
    fsKgVol: "",
    frequency: "2,3,4,5,6",
    via: "DIRECTO",
    transitTime: "1 dia aprox",
    charges: "HANDLING USD 0,04 LB MIN USD 50,00 // SED USD 25,00 // P/S Agente",
    additionalCharges: "DG SURCHARGE USD 0,30 KG // DG CADA UN MINIMA 100,00",
    validity: "28-2-2025",
    importantComments: "En caso de ser carga DG añadir USD 100,00 por UN"
  },
  {
    id: "2",
    agent: "ZIX CORPORATION",
    country: "USA",
    origin: "MIA",
    destination: "CLO",
    currency: "USD",
    airline: "TAMPA",
    minCargoGeneral: "SE DEBE VALIDAR POR CASO",
    rate45kg: "SE DEBE VALIDAR POR CASO",
    rate100kg: "SE DEBE VALIDAR POR CASO",
    rate300kg: "SE DEBE VALIDAR POR CASO",
    rate500kg: "SE DEBE VALIDAR POR CASO",
    rate1000kg: "SE DEBE VALIDAR POR CASO",
    fsMin: "",
    fsKgVol: "",
    frequency: "6",
    via: "DIRECTO",
    transitTime: "1 dia aprox",
    charges: "HANDLING USD 0,04 LB MIN USD 50,00 // SED USD 25,00 // P/S Agente",
    additionalCharges: "DG SURCHARGE USD 0,30 KG // DG CADA UN MINIMA 100,00",
    validity: "28-2-2025",
    importantComments: "En caso de ser carga DG añadir USD 100,00 por UN"
  },
  {
    id: "3",
    agent: "ZIX CORPORATION",
    country: "USA",
    origin: "MIA",
    destination: "BAQ",
    currency: "USD",
    airline: "TAMPA",
    minCargoGeneral: "SE DEBE VALIDAR POR CASO",
    rate45kg: "SE DEBE VALIDAR POR CASO",
    rate100kg: "SE DEBE VALIDAR POR CASO",
    rate300kg: "SE DEBE VALIDAR POR CASO",
    rate500kg: "SE DEBE VALIDAR POR CASO",
    rate1000kg: "SE DEBE VALIDAR POR CASO",
    fsMin: "",
    fsKgVol: "",
    frequency: "6",
    via: "DIRECTO",
    transitTime: "1 dia aprox",
    charges: "HANDLING USD 0,04 LB MIN USD 50,00 // SED USD 25,00 // P/S Agente",
    additionalCharges: "DG SURCHARGE USD 0,30 KG // DG CADA UN MINIMA 100,00",
    validity: "28-2-2025",
    importantComments: "En caso de ser carga DG añadir USD 100,00 por UN"
  },
  {
    id: "4",
    agent: "ZIX CORPORATION",
    country: "USA",
    origin: "MIA",
    destination: "BOG",
    currency: "USD",
    airline: "TAMPA",
    minCargoGeneral: 150,
    rate45kg: 1.05,
    rate100kg: 1.05,
    rate300kg: 1.05,
    rate500kg: 1.05,
    rate1000kg: 1.05,
    fsMin: "",
    fsKgVol: "",
    frequency: "1, 2, 3, 4, 5, 6, 7",
    via: "DIRECTO",
    transitTime: "1 dia aprox",
    charges: "HANDLING USD 0,04 LB MIN USD 50,00 // SED USD 25,00 // P/S Agente",
    additionalCharges: "DG SURCHARGE USD 0,30 KG // DG CADA UN MINIMA 100,00",
    validity: "28-2-2025",
    importantComments: "En caso de ser carga DG añadir USD 100,00 por UN"
  },
  {
    id: "5",
    agent: "TEC CARGO ITALIA",
    country: "ITALIA",
    origin: "MXP",
    destination: "BOG",
    currency: "EUR",
    airline: "AV",
    minCargoGeneral: 240,
    rate45kg: 4.85,
    rate100kg: 2.10,
    rate300kg: 1.95,
    rate500kg: 1.85,
    rate1000kg: 1.80,
    fsMin: "",
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD WB",
    transitTime: "4 a 6",
    charges: "P/S Agente",
    additionalCharges: "",
    validity: "30-10-2024",
    importantComments: ""
  },
  {
    id: "6",
    agent: "TEC CARGO ITALIA",
    country: "ITALIA",
    origin: "MXP",
    destination: "MED",
    currency: "EUR",
    airline: "AV",
    minCargoGeneral: 240,
    rate45kg: 5.15,
    rate100kg: 2.10,
    rate300kg: 1.95,
    rate500kg: 1.85,
    rate1000kg: 1.80,
    fsMin: "",
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD WB",
    transitTime: "4 a 6",
    charges: "P/S Agente",
    additionalCharges: "",
    validity: "30-10-2024",
    importantComments: ""
  },
  {
    id: "7",
    agent: "TEC CARGO ITALIA",
    country: "ITALIA",
    origin: "MXP",
    destination: "CLO",
    currency: "EUR",
    airline: "AV",
    minCargoGeneral: 240,
    rate45kg: 4.85,
    rate100kg: 2.33,
    rate300kg: 2.10,
    rate500kg: 2.00,
    rate1000kg: 2.20,
    fsMin: "",
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD WB",
    transitTime: "5 a 6",
    charges: "P/S Agente",
    additionalCharges: "",
    validity: "30-10-2024",
    importantComments: ""
  },
  {
    id: "8",
    agent: "TEC CARGO ITALIA",
    country: "ITALIA",
    origin: "MXP",
    destination: "BAQ",
    currency: "EUR",
    airline: "AV",
    minCargoGeneral: 240,
    rate45kg: 5.85,
    rate100kg: 3.00,
    rate300kg: 2.80,
    rate500kg: 2.70,
    rate1000kg: 2.65,
    fsMin: "",
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "",
    transitTime: "4 a 6",
    charges: "P/S Agente",
    additionalCharges: "",
    validity: "30-10-2024",
    importantComments: ""
  },
  {
    id: "9",
    agent: "BERGE",
    country: "ESPAÑA",
    origin: "MAD",
    destination: "BOG",
    currency: "EUR",
    airline: "AVIANCA",
    minCargoGeneral: "",
    rate45kg: "",
    rate100kg: 1.3,
    rate300kg: 1.20,
    rate500kg: 1.10,
    rate1000kg: 1.05,
    fsMin: 0.2,
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD BOG",
    transitTime: "4 vuelos/día",
    charges: "Handling & Docs: 80.00 Eur / Manejo PNS: 0.18 €/cw | Min. 35.00 Eur Airport transfer: 0.12 €/cw | Min. 38,00 Eur / Custom: Eur 40.00 / THC: Eur 0,05 €/cw | Min. 38,00 P/S Agente EUR 0,10 MIN Eur 35",
    additionalCharges: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga",
    validity: "30-10-2024",
    importantComments: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga"
  },
  {
    id: "10",
    agent: "BERGE",
    country: "ESPAÑA",
    origin: "MAD",
    destination: "CLO",
    currency: "EUR",
    airline: "AVIANCA",
    minCargoGeneral: "",
    rate45kg: "",
    rate100kg: 1.40,
    rate300kg: 1.30,
    rate500kg: 1.20,
    rate1000kg: 1.15,
    fsMin: 0.2,
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD CLO",
    transitTime: "D2D4D6",
    charges: "Handling & Docs: 80.00 Eur / Manejo PNS: 0.18 €/cw | Min. 35.00 Eur Airport transfer: 0.12 €/cw | Min. 38,00 Eur / Custom: Eur 40.00 / THC: Eur 0,05 €/cw | Min. 38,00 P/S Agente EUR 0,10 MIN Eur 35",
    additionalCharges: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga",
    validity: "30-10-2024",
    importantComments: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga"
  },
  {
    id: "11",
    agent: "BERGE",
    country: "ESPAÑA",
    origin: "MAD",
    destination: "MDE",
    currency: "EUR",
    airline: "AVIANCA",
    minCargoGeneral: "",
    rate45kg: "",
    rate100kg: 1.30,
    rate300kg: 1.20,
    rate500kg: 1.10,
    rate1000kg: 1.15,
    fsMin: 0.2,
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD MDE",
    transitTime: "D1D3D5D7",
    charges: "Handling & Docs: 80.00 Eur / Manejo PNS: 0.18 €/cw | Min. 35.00 Eur Airport transfer: 0.12 €/cw | Min. 38,00 Eur / Custom: Eur 40.00 / THC: Eur 0,05 €/cw | Min. 38,00 P/S Agente EUR 0,10 MIN Eur 35",
    additionalCharges: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga",
    validity: "30-10-2024",
    importantComments: "NA"
  },
  {
    id: "12",
    agent: "BERGE",
    country: "ESPAÑA",
    origin: "MAD",
    destination: "BAQ",
    currency: "EUR",
    airline: "AVIANCA",
    minCargoGeneral: "",
    rate45kg: "",
    rate100kg: 2.30,
    rate300kg: 2.20,
    rate500kg: 2.10,
    rate1000kg: 2.05,
    fsMin: 0.2,
    fsKgVol: "",
    frequency: "sujeto a espacios",
    via: "MAD BAQ",
    transitTime: "Diario",
    charges: "Handling & Docs: 80.00 Eur / Manejo PNS: 0.18 €/cw | Min. 35.00 Eur Airport transfer: 0.12 €/cw | Min. 38,00 Eur / Custom: Eur 40.00 / THC: Eur 0,05 €/cw | Min. 38,00 P/S Agente EUR 0,10 MIN Eur 35",
    additionalCharges: "El pick up se debe revisar caso a caso con los detalles puntuales de la carga",
    validity: "30-10-2024",
    importantComments: "NA"
  },
  {
    id: "13",
    agent: "STARMARK",
    country: "CHINA",
    origin: "PVG",
    destination: "BOG",
    currency: "USD",
    airline: "QT",
    minCargoGeneral: "",
    rate45kg: "NIL",
    rate100kg: 8.58,
    rate300kg: 5.09,
    rate500kg: 5.09,
    rate1000kg: 5.09,
    fsMin: "ALL IN",
    fsKgVol: "ALL IN",
    frequency: "Diario",
    via: "PVGLGGMADBOG",
    transitTime: "10 a 14",
    charges: "LOCAL CHARGES :CUSTOMS DECLARATION； USD35/BILL // DOCUMETNS；USD30/BILL // THC： USD0.08/KG,MIN USD15/BILL // if any Merchandise inspection,magnetic inspection,Customs inspection,etc happened,will subject to the cost.",
    additionalCharges: "For loose cartons only",
    validity: "24-10-2024",
    importantComments: "For loose cartons only"
  },
  {
    id: "14",
    agent: "STARMARK",
    country: "CHINA",
    origin: "PVG",
    destination: "CLO",
    currency: "USD",
    airline: "QT",
    minCargoGeneral: "",
    rate45kg: "NIL",
    rate100kg: 6.17,
    rate300kg: 5.68,
    rate500kg: 5.68,
    rate1000kg: 5.68,
    fsMin: "ALL IN",
    fsKgVol: "ALL IN",
    frequency: "Diario",
    via: "PVGLGGMADCLO",
    transitTime: "10 a 14",
    charges: "LOCAL CHARGES :CUSTOMS DECLARATION； USD35/BILL // DOCUMETNS；USD30/BILL // THC： USD0.08/KG,MIN USD15/BILL // if any Merchandise inspection,magnetic inspection,Customs inspection,etc happened,will subject to the cost.",
    additionalCharges: "For loose cartons only",
    validity: "24-10-2024",
    importantComments: "For loose cartons only"
  },
  {
    id: "15",
    agent: "STARMARK",
    country: "CHINA",
    origin: "PVG",
    destination: "MDE",
    currency: "USD",
    airline: "QT",
    minCargoGeneral: "",
    rate45kg: "NIL",
    rate100kg: 6.17,
    rate300kg: 5.68,
    rate500kg: 5.68,
    rate1000kg: 5.68,
    fsMin: "ALL IN",
    fsKgVol: "ALL IN",
    frequency: "Diario",
    via: "PVGLGGMADCLO",
    transitTime: "10 a 14",
    charges: "LOCAL CHARGES :CUSTOMS DECLARATION； USD35/BILL // DOCUMETNS；USD30/BILL // THC： USD0.08/KG,MIN USD15/BILL // if any Merchandise inspection,magnetic inspection,Customs inspection,etc happened,will subject to the cost.",
    additionalCharges: "For loose cartons only",
    validity: "24-10-2024",
    importantComments: "For loose cartons only"
  }
]

// Utility functions for Air freight calculations
export const getAirOrigins = (): string[] => {
  const origins = [...new Set(airRates.map(rate => rate.origin))]
  return origins.sort()
}

export const getAirDestinations = (): string[] => {
  const destinations = [...new Set(airRates.map(rate => rate.destination))]
  return destinations.sort()
}

export const getFilteredAirRates = (selectedOrigin: string, selectedDestination: string): AirRate[] => {
  if (!selectedOrigin || !selectedDestination) return []
  
  return airRates.filter(rate => 
    rate.origin.toLowerCase().includes(selectedOrigin.toLowerCase()) &&
    rate.destination.toLowerCase().includes(selectedDestination.toLowerCase())
  )
}

// Calculate chargeable weight (air freight uses weight or volume, whichever is higher)
export const calculateChargeableWeight = (actualWeight: number, volume: number): number => {
  const volumetricWeight = volume * 166.6667 // Air freight volumetric factor: 1 CBM = 166.6667 kg
  return Math.max(actualWeight, volumetricWeight)
}

// Get applicable rate based on weight brackets
export const getApplicableAirRate = (rate: AirRate, chargeableWeight: number): number | string => {
  if (typeof rate.minCargoGeneral === 'string' && rate.minCargoGeneral.includes('VALIDAR')) {
    return 'VALIDAR POR CASO'
  }

  if (chargeableWeight >= 1000 && typeof rate.rate1000kg === 'number') {
    return rate.rate1000kg
  } else if (chargeableWeight >= 500 && typeof rate.rate500kg === 'number') {
    return rate.rate500kg
  } else if (chargeableWeight >= 300 && typeof rate.rate300kg === 'number') {
    return rate.rate300kg
  } else if (chargeableWeight >= 100 && typeof rate.rate100kg === 'number') {
    return rate.rate100kg
  } else if (chargeableWeight >= 45 && typeof rate.rate45kg === 'number') {
    return rate.rate45kg
  } else {
    // Use minimum cargo general rate
    return typeof rate.minCargoGeneral === 'number' ? rate.minCargoGeneral : 'VALIDAR POR CASO'
  }
}

// Calculate total air freight cost
export interface AirRateCalculation {
  chargeableWeight: number
  applicableRate: number | string
  freightCost: number | string
  isMinimumApplied: boolean
  rateRange: string
  totalCost: number | string
}

export const calculateAirFreightCost = (
  rate: AirRate, 
  actualWeight: number, 
  volume: number,
  insurance: boolean = false,
  insuranceValue: string = ""
): AirRateCalculation => {
  const chargeableWeight = calculateChargeableWeight(actualWeight, volume)
  const applicableRate = getApplicableAirRate(rate, chargeableWeight)
  
  if (typeof applicableRate === 'string') {
    return {
      chargeableWeight,
      applicableRate,
      freightCost: applicableRate,
      isMinimumApplied: false,
      rateRange: 'VALIDAR',
      totalCost: applicableRate
    }
  }

  let freightCost: number
  let isMinimumApplied = false
  let rateRange = ''

  if (chargeableWeight >= 1000) {
    freightCost = chargeableWeight * applicableRate
    rateRange = '+1000 KG'
  } else if (chargeableWeight >= 500) {
    freightCost = chargeableWeight * applicableRate
    rateRange = '+500 KG'
  } else if (chargeableWeight >= 300) {
    freightCost = chargeableWeight * applicableRate
    rateRange = '+300 KG'
  } else if (chargeableWeight >= 100) {
    freightCost = chargeableWeight * applicableRate
    rateRange = '+100 KG'
  } else if (chargeableWeight >= 45) {
    freightCost = chargeableWeight * applicableRate
    rateRange = '+45 KG'
  } else {
    // Apply minimum cargo general
    if (typeof rate.minCargoGeneral === 'number') {
      freightCost = rate.minCargoGeneral
      isMinimumApplied = true
      rateRange = 'Minimum'
    } else {
      freightCost = 0
      rateRange = 'VALIDAR'
    }
  }

  // Add insurance cost if applicable
  let insuranceCost = 0
  if (insurance && insuranceValue) {
    const insValue = parseFloat(insuranceValue)
    if (!isNaN(insValue)) {
      insuranceCost = insValue * 0.002 // 0.2% insurance rate
    }
  }

  const totalCost = freightCost + insuranceCost

  return {
    chargeableWeight,
    applicableRate,
    freightCost,
    isMinimumApplied,
    rateRange,
    totalCost
  }
}
