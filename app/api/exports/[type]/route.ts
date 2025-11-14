import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ type: string }> }
) {
  try {
    const { type } = await params
    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format') || 'csv'

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll: async () => (await cookies()).getAll(),
          setAll: async () => {},
        },
      }
    )

    let data: any[] = []
    let headers: string[] = []

    if (type === 'orders') {
      const { data: orders } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
      
      data = orders || []
      headers = ['ID', 'Cliente', 'Total', 'Status', 'Data']
    } else if (type === 'customers') {
      const { data: customers } = await supabase
        .from('profiles')
        .select('*')
      
      data = customers || []
      headers = ['ID', 'Nome', 'Email', 'Data de Cadastro']
    } else if (type === 'waitlist') {
      const { data: waitlist } = await supabase
        .from('waitlist')
        .select('*')
        .order('created_at', { ascending: false })
      
      data = waitlist || []
      headers = ['Nome', 'Email', 'Telefone', 'Data']
    }

    if (format === 'csv') {
      const csvContent = [
        headers.join(','),
        ...data.map(row => Object.values(row).join(','))
      ].join('\n')

      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="${type}.csv"`
        }
      })
    } else {
      const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<${type}>
${data.map(row => `  <item>
${Object.entries(row).map(([key, value]) => `    <${key}>${value}</${key}>`).join('\n')}
  </item>`).join('\n')}
</${type}>`

      return new NextResponse(xmlContent, {
        headers: {
          'Content-Type': 'application/xml',
          'Content-Disposition': `attachment; filename="${type}.xml"`
        }
      })
    }
  } catch (error) {
    console.error('[v0] Erro ao exportar:', error)
    return NextResponse.json(
      { error: 'Erro ao exportar dados' },
      { status: 500 }
    )
  }
}
