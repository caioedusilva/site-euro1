'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-black">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4 w-32 h-auto">
              <Image
                src="/eurotreino-logo.png"
                alt="EUROTREINO"
                width={120}
                height={60}
                className="w-full h-auto"
              />
            </div>
            <p className="text-sm text-muted-foreground">Vestuário fitness e treinos IA de alta performance</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Produtos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="text-muted-foreground hover:text-neon transition">Loja</Link></li>
              <li><Link href="/cart" className="text-muted-foreground hover:text-neon transition">Carrinho</Link></li>
              <li><Link href="/shop" className="text-muted-foreground hover:text-neon transition">Todos Produtos</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/workouts" className="text-muted-foreground hover:text-neon transition">Treinos IA</Link></li>
              <li><Link href="/diets" className="text-muted-foreground hover:text-neon transition">Dietas IA</Link></li>
              <li><Link href="/news" className="text-muted-foreground hover:text-neon transition">Blog</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-neon transition">Sobre</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-neon transition">Contato</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-neon transition">Privacidade</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-neon transition">Termos</Link></li>
              <li><Link href="/returns" className="text-muted-foreground hover:text-neon transition">Devoluções</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 EUROTREINO. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <a href="https://wa.me/5514997823040" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-neon transition text-sm">
              WhatsApp
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-neon transition text-sm">
              Instagram
            </a>
            <a href="mailto:contato@eurotreino.com.br" className="text-muted-foreground hover:text-neon transition text-sm">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
