'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import CountdownTimer from '@/components/countdown-timer'
import Image from 'next/image'

export default function Hero() {
  return (
    <>
      <CountdownTimer />
      <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(57, 255, 20, 0.05) 25%, rgba(57, 255, 20, 0.05) 26%, transparent 27%, transparent 74%, rgba(57, 255, 20, 0.05) 75%, rgba(57, 255, 20, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(57, 255, 20, 0.05) 25%, rgba(57, 255, 20, 0.05) 26%, transparent 27%, transparent 74%, rgba(57, 255, 20, 0.05) 75%, rgba(57, 255, 20, 0.05) 76%, transparent 77%, transparent)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight text-balance">
              Vestuário Fitness
              <span className="block text-neon">
                de Alta Performance
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto lg:mx-0 text-pretty">
              Camisetas oversized, tops e macaquinhos fitness. Estilo agressivo, conforto extremo e performance garantida para treinos intensos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/shop">
                <Button className="w-full sm:w-auto bg-neon text-black hover:bg-neon-bright px-8 py-6 text-lg font-bold rounded-lg transition-all">
                  Ver Produtos
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="w-full sm:w-auto border-neon text-neon hover:bg-neon/10 px-8 py-6 text-lg font-bold rounded-lg transition-all">
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Image - Hero Logo Display */}
          <div className="flex-1 relative h-96 lg:h-full w-full rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-neon/20 rounded-lg border-2 border-neon/30 flex items-center justify-center p-8">
              <Image
                src="/eurotreino-logo.png"
                alt="EUROTREINO Logo"
                width={400}
                height={300}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
