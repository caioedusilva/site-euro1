import { NextRequest, NextResponse } from 'next/server'

// Tipos de serviços dos Correios
type ShippingService = 'PAC' | 'SEDEX'

interface ShippingCalculation {
  service: ShippingService
  price: number
  days: number
}

// Função simulada para calcular frete (você deve substituir pela API real dos Correios ou Melhor Envio)
function calculateShipping(
  cep: string,
  weight: number,
  service: ShippingService
): ShippingCalculation | null {
  console.log('[v0] Calculando frete:', { cep, weight, service })

  // Simulação - substituir por integração real com API dos Correios
  // Por enquanto, retorna valores fixos baseados no serviço
  const basePrice = service === 'PAC' ? 15 : 25
  const baseDays = service === 'PAC' ? 8 : 3

  return {
    service,
    price: basePrice + (weight * 0.5),
    days: baseDays,
  }
}

export async function POST(request: NextRequest) {
  try {
    const { cep, weight } = await request.json()

    console.log('[v0] Request de cálculo de frete:', { cep, weight })

    if (!cep || !weight) {
      return NextResponse.json(
        { error: 'CEP e peso são obrigatórios' },
        { status: 400 }
      )
    }

    // Limpar CEP (remover hífens e espaços)
    const cleanCep = cep.replace(/\D/g, '')

    if (cleanCep.length !== 8) {
      return NextResponse.json(
        { error: 'CEP inválido' },
        { status: 400 }
      )
    }

    // Calcular ambos os serviços
    const pac = calculateShipping(cleanCep, weight, 'PAC')
    const sedex = calculateShipping(cleanCep, weight, 'SEDEX')

    const options = [pac, sedex].filter(Boolean)

    console.log('[v0] Opções de frete calculadas:', options)

    return NextResponse.json({
      success: true,
      options,
    })
  } catch (error) {
    console.error('[v0] Erro ao calcular frete:', error)
    return NextResponse.json(
      { error: 'Erro ao calcular frete' },
      { status: 500 }
    )
  }
}
