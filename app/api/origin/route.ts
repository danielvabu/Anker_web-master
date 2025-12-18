import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export const runtime = 'edge';

interface OriginChargeData {
  item: string | null
  currency: string | null
  rate: string | null
  unit: string | null
  min: string | null
  agent_name: string | null
  contact: string | null
  email: string | null
  phone: string | null
  country: string | null
  port: string | null
  client_country: string | null
  modality: string | null
  operation: string | null
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const country = searchParams.get('country')
    
    if (!country) {
      return NextResponse.json(
        { success: false, error: 'El parámetro country es requerido' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    
    console.log(`[API] Buscando origin charges para país: ${country}`)
    
    // Obtener todos los origin charges para el país especificado
    const { data, error } = await supabase
      .from('origin_charges')
      .select(`
        item,
        currency,
        rate,
        unit,
        min,
        agent_name,
        contact,
        email,
        phone,
        country,
        port,
        client_country,
        modality,
        operation
      `)
      .ilike('country', country)
      .not('country', 'is', null)
      .not('country', 'eq', '')
    
    if (error) {
      console.error('Error al obtener origin charges:', error)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Error al obtener origin charges',
          details: error.message 
        },
        { status: 500 }
      )
    }
    
    if (!data || data.length === 0) {
      console.log(`[API] No se encontraron origin charges para: ${country}`)
      return NextResponse.json(
        { 
          success: false, 
          error: `No se encontraron origin charges para ${country}` 
        },
        { status: 404 }
      )
    }

    console.log(`[API] Origin charges encontrados: ${data.length} registros para ${country}`)
    
    // Transformar los datos para que coincidan con el formato esperado por el frontend
    const transformedData = data.map((item: OriginChargeData) => ({
      item: item.item || '',
      currency: item.currency || 'USD',
      rate: item.rate || '',
      unit: item.unit || '',
      min: item.min || '',
      agentName: item.agent_name || '',
      contactName: item.contact || '',
      contactEmail: item.email || '',
      contactPhone: item.phone || '',
      country: item.country || '',
      portName: item.port || '',
      clientCountry: item.client_country || '',
      modality: item.modality || '',
      operation: item.operation || '',
    }))

    return NextResponse.json({
      success: true,
      data: transformedData,
      meta: {
        total: transformedData.length,
        country: country,
        source: 'origin_charges table'
      }
    })
    
  } catch (error) {
    console.error('Error inesperado en /api/origin:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error interno del servidor',
        details: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
}
