'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Download, Search } from 'lucide-react'

interface WaitlistEntry {
  id: string
  nome: string
  email: string
  telefone?: string
  created_at: string
}

export default function AdminWaitlistManager({ waitlist: initialWaitlist }: { waitlist: WaitlistEntry[] }) {
  const [waitlist] = useState(initialWaitlist)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredWaitlist = waitlist.filter(entry => 
    entry.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const exportToCSV = () => {
    const headers = ['Nome', 'Email', 'Telefone', 'Data de Inscrição']
    const rows = waitlist.map(entry => [
      entry.nome,
      entry.email,
      entry.telefone || '',
      new Date(entry.created_at).toLocaleDateString('pt-BR')
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `waitlist_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-background border-border focus:border-neon"
          />
        </div>
        <Button
          onClick={exportToCSV}
          className="bg-neon text-black hover:bg-neon-bright"
        >
          <Download className="h-4 w-4 mr-2" />
          Exportar CSV
        </Button>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Total de inscritos: {filteredWaitlist.length}
        </p>
        
        {filteredWaitlist.length === 0 ? (
          <Card className="border-2 border-border">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">Nenhuma inscrição encontrada</p>
            </CardContent>
          </Card>
        ) : (
          <div className="border-2 border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-card">
                <tr>
                  <th className="text-left p-4 font-bold">Nome</th>
                  <th className="text-left p-4 font-bold">Email</th>
                  <th className="text-left p-4 font-bold">Telefone</th>
                  <th className="text-left p-4 font-bold">Data</th>
                </tr>
              </thead>
              <tbody>
                {filteredWaitlist.map((entry) => (
                  <tr key={entry.id} className="border-t border-border hover:bg-card transition">
                    <td className="p-4">{entry.nome}</td>
                    <td className="p-4">{entry.email}</td>
                    <td className="p-4">{entry.telefone || '-'}</td>
                    <td className="p-4">
                      {new Date(entry.created_at).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
