'use client'

import Link from 'next/link'
import { Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePathname } from 'next/navigation'

export default function HomeButton() {
  const pathname = usePathname()
  
  if (pathname === '/') {
    return null
  }

  return (
    <Link href="/" className="fixed bottom-6 right-6 z-50">
      <Button 
        size="icon" 
        className="h-14 w-14 rounded-full bg-accent text-accent-foreground hover:bg-neon-bright shadow-lg transition-all duration-300 hover:scale-110"
        title="Voltar para a página inicial"
      >
        <Home className="h-6 w-6" />
        <span className="sr-only">Voltar para a página inicial</span>
      </Button>
    </Link>
  )
}
