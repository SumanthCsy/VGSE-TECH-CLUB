"use client"

import { useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"

export function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight * 0.7

    let animationId: number

    // Particle system for 3D effect
    const particles: Array<{
      x: number
      y: number
      z: number
      vx: number
      vy: number
      vz: number
      size: number
    }> = []

    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: (Math.random() - 0.5) * canvas.width,
        y: (Math.random() - 0.5) * canvas.height,
        z: Math.random() * 500,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        vz: (Math.random() - 0.5) * 3,
        size: Math.random() * 2 + 1,
      })
    }

    const animate = () => {
      // Clear with dark background
      ctx.fillStyle = "rgba(15, 23, 42, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.z += particle.vz

        // Wrap around edges
        if (particle.x > canvas.width / 2) particle.x = -canvas.width / 2
        if (particle.x < -canvas.width / 2) particle.x = canvas.width / 2
        if (particle.y > canvas.height / 2) particle.y = -canvas.height / 2
        if (particle.y < -canvas.height / 2) particle.y = canvas.height / 2
        if (particle.z > 500) particle.z = 0

        // Project 3D to 2D
        const scale = 300 / (300 + particle.z)
        const x2d = canvas.width / 2 + particle.x * scale
        const y2d = canvas.height / 2 + particle.y * scale
        const size = particle.size * scale

        if (size > 0.1) {
          // Draw particle with glow
          const opacity = (500 - particle.z) / 500
          ctx.fillStyle = `rgba(168, 85, 247, ${opacity * 0.6})`
          ctx.beginPath()
          ctx.arc(x2d, y2d, size, 0, Math.PI * 2)
          ctx.fill()
        }

        // Draw connecting lines
        particles.forEach((other) => {
          const dx = other.x - particle.x
          const dy = other.y - particle.y
          const dz = other.z - particle.z
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (distance < 100) {
            ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - distance / 100) * 0.2})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(x2d, y2d)
            const scale2 = 300 / (300 + other.z)
            const x2d2 = canvas.width / 2 + other.x * scale2
            const y2d2 = canvas.height / 2 + other.y * scale2
            ctx.lineTo(x2d2, y2d2)
            ctx.stroke()
          }
        })
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 0.7
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <div className="relative w-full h-screen pt-16 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pt-16">
        <div className="text-center space-y-6 slide-in-up">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-tight">
            VGSE TECH CLUB
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light">Learn Together, Rise Together</p>
          <p className="text-lg text-slate-400 font-light max-w-2xl">Part of Vaageswari College Of Engineering</p>

          <div className="flex gap-4 justify-center pt-4 flex-wrap">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
              Explore Activities
            </button>
            <button className="px-8 py-3 border border-slate-600 text-slate-300 rounded-lg font-semibold hover:border-slate-400 hover:text-slate-100 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-slate-400" size={28} />
        </div>
      </div>
    </div>
  )
}
