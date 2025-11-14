import { NextRequest, NextResponse } from 'next/server'

interface ViaCepResponse {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const cep = searchParams.get('cep')

    console.log('[v0] Buscando endereço para CEP:', cep)

    if (!cep) {
      return NextResponse.json(
        { error: 'CEP é obrigatório' },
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

    // Buscar endereço via ViaCEP
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
    
    if (!response.ok) {
      throw new Error('Erro ao buscar CEP')
    }

    const data: ViaCepResponse = await response.json()

    console.log('[v0] Resposta ViaCEP:', data)

    if (data.erro) {
      return NextResponse.json(
        { error: 'CEP não encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      address: {
        street: data.logradouro,
        neighborhood: data.bairro,
        city: data.localidade,
        state: data.uf,
        zipCode: data.cep,
      },
    })
  } catch (error) {
    console.error('[v0] Erro ao buscar endereço:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar endereço' },
      { status: 500 }
    )
  }
}
