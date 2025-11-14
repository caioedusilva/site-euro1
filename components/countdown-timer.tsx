'use client'

import { useState, useEffect } from 'react'

interface TimeLeft {
  dias: number
  horas: number
  minutos: number
  segundos: number
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ dias: 0, horas: 0, minutos: 0, segundos: 0 })
  const [launchPassed, setLaunchPassed] = useState(false)

  useEffect(() => {
    // Target: November 25, 2025 at 19:00 Brazil Time (UTC-3)
    const launchDate = new Date('2025-11-25T19:00:00-03:00').getTime()
    
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = launchDate - now

      if (difference <= 0) {
        setLaunchPassed(true)
        return
      }

      setTimeLeft({
        dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
        horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutos: Math.floor((difference / 1000 / 60) % 60),
        segundos: Math.floor((difference / 1000) % 60),
      })
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (launchPassed) {
    return null
  }

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="bg-card border-2 border-accent rounded-lg p-3 sm:p-4 min-w-16 sm:min-w-20">
        <div className="text-2xl sm:text-3xl font-bold text-accent tabular-nums">
          {String(value).padStart(2, '0')}
        </div>
      </div>
      <span className="text-xs sm:text-sm font-medium text-muted-foreground uppercase">{label}</span>
    </div>
  )

  return (
    <div className="py-8 px-4 border-b border-border bg-card/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-lg sm:text-xl font-bold text-accent mb-6">
          Pré-Lançamento Oficial
        </h2>
        <div className="flex justify-center items-center gap-2 sm:gap-4 flex-wrap">
          <TimeUnit value={timeLeft.dias} label="Dias" />
          <div className="text-2xl font-bold text-accent">:</div>
          <TimeUnit value={timeLeft.horas} label="Horas" />
          <div className="text-2xl font-bold text-accent">:</div>
          <TimeUnit value={timeLeft.minutos} label="Minutos" />
          <div className="text-2xl font-bold text-accent">:</div>
          <TimeUnit value={timeLeft.segundos} label="Segundos" />
        </div>
      </div>
    </div>
  )
}
