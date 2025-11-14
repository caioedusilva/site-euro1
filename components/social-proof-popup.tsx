'use client'

import { useState, useEffect } from 'react'
import { ShoppingBag, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PopupConfig {
  enabled: boolean
  frequency: number
  duration: number
  messages: string[]
  names: string[]
}

export default function SocialProofPopup() {
  const [visible, setVisible] = useState(false)
  const [config, setConfig] = useState<PopupConfig | null>(null)
  const [currentMessage, setCurrentMessage] = useState('')

  useEffect(() => {
    // Buscar configurações do pop-up
    const fetchConfig = async () => {
      try {
        const response = await fetch('/api/social-proof/config')
        const data = await response.json()
        if (data.enabled) {
          setConfig(data)
        }
      } catch (error) {
        console.log('[v0] Erro ao carregar configuração de pop-up:', error)
      }
    }

    fetchConfig()
  }, [])

  useEffect(() => {
    if (!config || !config.enabled) return

    const showPopup = () => {
      // Seleciona mensagem aleatória
      const randomMessage = config.messages[Math.floor(Math.random() * config.messages.length)]
      const randomName = config.names[Math.floor(Math.random() * config.names.length)]
      
      setCurrentMessage(randomMessage.replace('{name}', randomName))
      setVisible(true)

      // Registrar visualização
      fetch('/api/social-proof/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentMessage })
      }).catch(err => console.log('[v0] Erro ao registrar visualização:', err))

      // Ocultar após duração configurada
      setTimeout(() => {
        setVisible(false)
      }, config.duration * 1000)
    }

    // Intervalo entre pop-ups
    const interval = setInterval(showPopup, config.frequency * 1000)

    return () => clearInterval(interval)
  }, [config, currentMessage])

  if (!visible || !config) return null

  return (
    <div className="fixed bottom-24 left-6 z-40 animate-slide-up">
      <div className="bg-card border-2 border-neon rounded-lg shadow-2xl p-4 max-w-sm flex items-start gap-3">
        <div className="bg-neon/20 p-2 rounded-full">
          <ShoppingBag className="h-5 w-5 text-neon" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">{currentMessage}</p>
          <p className="text-xs text-muted-foreground mt-1">Há alguns minutos</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-neon/20"
          onClick={() => setVisible(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
