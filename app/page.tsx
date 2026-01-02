"use client"

import { useState } from "react"
import { LenisProvider } from "@/components/lenis-provider"
import { CustomCursor } from "@/components/custom-cursor"
import { ThemeToggle } from "@/components/theme-toggle"
import { Preloader } from "@/components/preloader"
import { FloatingNavbar } from "@/components/floating-navbar"
import { HeroSection } from "@/components/sections/hero-section"
import { ManifestoSection } from "@/components/sections/manifesto-section"
import { AboutSection } from "@/components/sections/about-section"
import { EventsSection } from "@/components/sections/events-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { PrizesSection } from "@/components/sections/prizes-section"
import { DashboardSection } from "@/components/sections/dashboard-section"
import { FooterSection } from "@/components/sections/footer-section"
import Landing from "@/components/landing"

export default function Home() {
  const [isPreloading, setIsPreloading] = useState(true)

  return (
    // <LenisProvider>
    //   <main className="custom-cursor bg-background">
    //     {isPreloading && <Preloader onLoadingComplete={() => setIsPreloading(false)} />}
    //     <Landing/>
    //     <CustomCursor />
    //     <ThemeToggle />
    //     {!isPreloading && <FloatingNavbar />}
    //     <HeroSection />
    //     <ManifestoSection />
    //     <AboutSection />
    //     <EventsSection />
    //     <GallerySection />
    //     {/* <PrizesSection /> */}
    //     <DashboardSection />
    //     <FooterSection />
    //   </main>
    // </LenisProvider>
    <Landing/>
  )
}
