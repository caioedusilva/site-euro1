'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import CountdownTimer from '@/components/countdown-timer'
import Hero from '@/components/hero'
import ProductShowcase from '@/components/product-showcase'
import Footer from '@/components/footer'
import HomeButton from '@/components/home-button'
import WaitlistForm from '@/components/waitlist-form'
import SocialProofPopup from '@/components/social-proof-popup'
import AuthRequiredAlert from '@/components/auth-required-alert'
import VideoSection from '@/components/video-section'

export default function Home() {
  return (
    <>
      <AuthRequiredAlert />
      <Header />
      <Hero />
      
      <section className="py-12 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <VideoSection pagina="home" />
        </div>
      </section>

      <ProductShowcase />
      <WaitlistForm />
      <Footer />
      <HomeButton />
      <SocialProofPopup />
    </>
  )
}
