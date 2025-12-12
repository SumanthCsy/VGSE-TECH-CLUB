"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Hero3D } from "@/components/hero-3d"
import { ActivityGrid } from "@/components/activity-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navigation />
      <Hero3D />
      {/* Scrolling announcement banner */}
      <div className="relative overflow-hidden bg-slate-900 py-3">
        <div className="animate-marquee whitespace-nowrap flex">
          <span className="mx-4 text-slate-300 font-medium">
            We are testing the site and will update soon....
          </span>
          <span className="mx-4 text-slate-300 font-medium">
            We are testing the site and will update soon....
          </span>
          <span className="mx-4 text-slate-300 font-medium">
            We are testing the site and will update soon....
          </span>
          <span className="mx-4 text-slate-300 font-medium">
            We are testing the site and will update soon....
          </span>
        </div>
      </div>
      <ActivityGrid />
      <Footer />
    </main>
  )
}