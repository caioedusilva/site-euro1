'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Plus, Trash2, CheckCircle2 } from 'lucide-react'

interface SocialProofConfig {
  id: string
  enabled: boolean
  frequency: number
  duration: number
  messages: string[]
  names: string[]
}

interface Log {
  id: string
  message: string
  created_at: string
}

export default function AdminSocialProofManager({ config: initialConfig, logs }: { config: SocialProofConfig | null, logs: Log[] }) {
  const [config, setConfig] = useState(initialConfig || {
    id: '',
    enabled: false,
    frequency: 30,
    duration: 5,
    messages: [],
    names: []
  })
  const [newMessage, setNewMessage] = useState('')
  const [newName, setNewName] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSave = async () => {
    setStatus('loading')
    
    try {
      const response = await fetch('/api/social-proof/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      })

      if (response.ok) {
        setStatus('success')
        setMessage('Configurações salvas com sucesso!')
      } else {
        setStatus('error')
        setMessage('Erro ao salvar configurações')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao conectar com o servidor')
    }
  }

  const addMessage = () => {
    if (newMessage.trim()) {
      setConfig({
        ...config,
        messages: [...config.messages, newMessage.trim()]
      })
      setNewMessage('')
    }
  }

  const removeMessage = (index: number) => {
    setConfig({
      ...config,
      messages: config.messages.filter((_, i) => i !== index)
    })
  }

  const addName = () => {
    if (newName.trim()) {
      setConfig({
        ...config,
        names: [...config.names, newName.trim()]
      })
      setNewName('')
    }
  }

  const removeName = (index: number) => {
    setConfig({
      ...config,
      names: config.names.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-border">
        <CardHeader>
          <CardTitle>Configurações Gerais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Ativar Pop-ups</Label>
              <p className="text-sm text-muted-foreground">
                Exibir notificações de prova social no site
              </p>
            </div>
            <Switch
              checked={config.enabled}
              onCheckedChange={(checked) => setConfig({ ...config, enabled: checked })}
            />
          </div>

          <div>
            <Label htmlFor="frequency">Frequência (segundos)</Label>
            <Input
              id="frequency"
              type="number"
              value={config.frequency}
              onChange={(e) => setConfig({ ...config, frequency: parseInt(e.target.value) })}
              className="bg-background border-border focus:border-neon"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Tempo entre cada pop-up
            </p>
          </div>

          <div>
            <Label htmlFor="duration">Duração (segundos)</Label>
            <Input
              id="duration"
              type="number"
              value={config.duration}
              onChange={(e) => setConfig({ ...config, duration: parseInt(e.target.value) })}
              className="bg-background border-border focus:border-neon"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Tempo que o pop-up fica visível
            </p>
          </div>

          {status === 'success' && (
            <Alert className="bg-neon/10 border-neon">
              <CheckCircle2 className="h-4 w-4 text-neon" />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {status === 'error' && (
            <Alert variant="destructive">
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          <Button
            onClick={handleSave}
            disabled={status === 'loading'}
            className="bg-neon text-black hover:bg-neon-bright"
          >
            {status === 'loading' ? 'Salvando...' : 'Salvar Configurações'}
          </Button>
        </CardContent>
      </Card>

      <Card className="border-2 border-border">
        <CardHeader>
          <CardTitle>Mensagens</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ex: {name} acabou de comprar..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addMessage()}
              className="bg-background border-border focus:border-neon"
            />
            <Button onClick={addMessage} className="bg-neon text-black hover:bg-neon-bright">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {config.messages.map((msg, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-card rounded border border-border">
                <span className="flex-1">{msg}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeMessage(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-border">
        <CardHeader>
          <CardTitle>Nomes Fictícios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ex: João Silva"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addName()}
              className="bg-background border-border focus:border-neon"
            />
            <Button onClick={addName} className="bg-neon text-black hover:bg-neon-bright">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {config.names.map((name, index) => (
              <div key={index} className="flex items-center gap-2 px-3 py-1 bg-card rounded border border-border">
                <span>{name}</span>
                <button
                  onClick={() => removeName(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-border">
        <CardHeader>
          <CardTitle>Estatísticas (últimas 100 exibições)</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Total de visualizações: {logs.length}
          </p>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className="p-3 bg-card rounded border border-border text-sm">
                <p>{log.message}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(log.created_at).toLocaleString('pt-BR')}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
