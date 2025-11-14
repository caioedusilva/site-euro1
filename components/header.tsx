'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Menu, X, ShoppingCart, User, Lightbulb } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart-store'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()
  const { getTotalItems } = useCartStore()
  const cartCount = getTotalItems()

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
    }
    
    checkAuth()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Image 
            src="/eurotreino-logo.png" 
            alt="EUROTREINO" 
            width={140} 
            height={56}
            className="h-14 w-auto transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/shop" className="text-sm font-medium hover:text-neon transition">
            Loja
          </Link>
          {isLoggedIn ? (
            <>
              <Link href="/workouts" className="text-sm font-medium hover:text-neon transition">
                Treinos IA
              </Link>
              <Link href="/diets" className="text-sm font-medium hover:text-neon transition">
                Dietas IA
              </Link>
              <Link href="/suggestions" className="text-sm font-medium hover:text-neon transition flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" />
                Sugestões
              </Link>
            </>
          ) : null}
          <Link href="/news" className="text-sm font-medium hover:text-neon transition">
            Blog
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-neon transition">
            Sobre
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-neon transition">
            Contato
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon" className="hover:bg-neon/20 hover:text-neon">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-neon text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
          <Link href={isLoggedIn ? "/dashboard" : "/auth/login"}>
            <Button variant="ghost" size="icon" className="hover:bg-neon/20 hover:text-neon">
              <User className="w-5 h-5" />
            </Button>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-card rounded transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="px-4 py-4 space-y-2">
            <Link href="/shop" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
              Loja
            </Link>
            {isLoggedIn ? (
              <>
                <Link href="/workouts" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
                  Treinos IA
                </Link>
                <Link href="/diets" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
                  Dietas IA
                </Link>
                <Link href="/suggestions" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  Sugestões
                </Link>
              </>
            ) : null}
            <Link href="/news" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
              Blog
            </Link>
            <Link href="/about" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
              Sobre
            </Link>
            <Link href="/contact" className="block px-3 py-2 hover:bg-card hover:text-neon rounded transition">
              Contato
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
