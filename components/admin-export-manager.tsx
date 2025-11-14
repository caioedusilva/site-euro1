'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, FileSpreadsheet, FileCode } from 'lucide-react'

export default function AdminExportManager() {
  const exportData = async (type: 'orders' | 'customers' | 'waitlist', format: 'csv' | 'xml') => {
    try {
      const response = await fetch(`/api/exports/${type}?format=${format}`)
      const blob = await response.blob()
      
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${type}_${new Date().toISOString().split('T')[0]}.${format}`
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch (error) {
      console.error('[v0] Erro ao exportar:', error)
      alert('Erro ao exportar dados')
    }
  }

  const exportOptions = [
    {
      title: 'Pedidos',
      description: 'Exportar todos os pedidos realizados',
      type: 'orders' as const,
    },
    {
      title: 'Clientes',
      description: 'Exportar lista de clientes cadastrados',
      type: 'customers' as const,
    },
    {
      title: 'Lista de Espera',
      description: 'Exportar inscrições da waitlist',
      type: 'waitlist' as const,
    },
  ]

  return (
    <div className="grid gap-6">
      {exportOptions.map((option) => (
        <Card key={option.type} className="border-2 border-border hover:border-neon transition">
          <CardHeader>
            <CardTitle>{option.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{option.description}</p>
            <div className="flex gap-2">
              <Button
                onClick={() => exportData(option.type, 'csv')}
                className="bg-neon text-black hover:bg-neon-bright"
              >
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Exportar Excel (.csv)
              </Button>
              <Button
                onClick={() => exportData(option.type, 'xml')}
                variant="outline"
                className="border-border hover:border-neon hover:bg-neon/10"
              >
                <FileCode className="h-4 w-4 mr-2" />
                Exportar XML
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
