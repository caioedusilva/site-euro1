'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Lock, X } from 'lucide-react'

export default function AuthRequiredAlert() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const authRequired = searchParams.get('auth_required')
    
    if (authRequired) {
      setVisible(true)
      
      switch (authRequired) {
        case 'treinos':
          setMessage('Para acessar treinos personalizados, faça login na sua conta.')
          break
        case 'dietas':
          setMessage('Para acessar dietas personalizadas, faça login na sua conta.')
          break
        default:
          setMessage('Para acessar este conteúdo, faça login na sua conta.')
      }
    }
  }, [searchParams])

  const handleClose = () => {
    setVisible(false)
    // Remover parâmetro da URL
    router.replace('/')
  }

  const handleLogin = () => {
    router.push('/auth/login')
  }

  if (!visible) return null

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-slide-down">
      <Alert className="bg-card border-2 border-neon shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="bg-neon/20 p-2 rounded-full">
            <Lock className="h-5 w-5 text-neon" />
          </div>
          <div className="flex-1">
            <AlertDescription className="text-foreground font-medium mb-3">
              {message}
            </AlertDescription>
            <div className="flex gap-2">
              <Button
                onClick={handleLogin}
                className="bg-neon text-black hover:bg-neon-bright"
              >
                Fazer Login
              </Button>
              <Button
                variant="outline"
                onClick={handleClose}
                className="border-border hover:bg-card"
              >
                Fechar
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:bg-neon/20"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </Alert>
    </div>
  )
}
