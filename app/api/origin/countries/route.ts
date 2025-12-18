import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export const runtime = 'edge';

interface OriginChargeCountry {
  country: string | null
}

export async function GET() {
  try {
    const supabase = await createClient()
    
    // Obtener países únicos de origin charges
    const { data, error } = await supabase
      .from('origin_charges')
      .select('country')
      .not('country', 'is', null)
      .not('country', 'eq', '')
    
    if (error) {
      console.error('Error al obtener países de origin charges:', error)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Error al obtener países de origin charges',
          details: error.message 
        },
        { status: 500 }
      )
    }
    
    if (!data || data.length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'No se encontraron países en origin charges' 
        },
        { status: 404 }
      )
    }
    
    // Extraer países únicos y filtrar valores vacíos/nulos
    const uniqueCountries = [...new Set(
      data
        .map((item: OriginChargeCountry) => item.country?.trim())
        .filter((country: string | null | undefined): country is string => country != null && country.length > 0)
    )].sort()
    
    console.log(`[API] Países de origen encontrados: ${uniqueCountries.length}`)
    console.log(`[API] Lista de países de origen:`, uniqueCountries)
    
    return NextResponse.json({
      success: true,
      data: uniqueCountries,
      meta: {
        total: uniqueCountries.length,
        source: 'origin_charges table'
      }
    })
    
  } catch (error) {
    console.error('Error inesperado en /api/origin/countries:', error)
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
