'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle2, Loader2 } from 'lucide-react'

export default function WaitlistForm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Inscrição realizada com sucesso! Verifique seu e-mail.')
        setFormData({ nome: '', email: '', telefone: '' })
      } else {
        setStatus('error')
        setMessage(data.error || 'Erro ao processar inscrição')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao conectar com o servidor')
    }
  }

  return (
    <section className="py-16 px-4 bg-card border-t border-b border-border">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Entre na <span className="text-neon">Lista de Espera</span>
          </h2>
          <p className="text-muted-foreground">
            Seja o primeiro a saber sobre novos produtos, promoções exclusivas e conteúdos de treino.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="nome">Nome Completo</Label>
            <Input
              id="nome"
              type="text"
              required
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="bg-background border-border focus:border-neon focus:ring-neon"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-background border-border focus:border-neon focus:ring-neon"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <Label htmlFor="telefone">Telefone (opcional)</Label>
            <Input
              id="telefone"
              type="tel"
              value={formData.telefone}
              onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
              className="bg-background border-border focus:border-neon focus:ring-neon"
              placeholder="(14) 99999-9999"
            />
          </div>

          {status === 'success' && (
            <Alert className="bg-neon/10 border-neon text-foreground">
              <CheckCircle2 className="h-4 w-4 text-neon" />
              <AlertDescription className="text-foreground">
                {message}
              </AlertDescription>
            </Alert>
          )}

          {status === 'error' && (
            <Alert variant="destructive">
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-neon text-black hover:bg-neon-bright font-bold py-6 text-lg"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processando...
              </>
            ) : (
              'Entrar na Lista de Espera'
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
