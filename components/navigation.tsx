"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img 
              src="/vgsetech.png" 
              alt="VGSE Tech Club Logo" 
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-400 hover:text-slate-200 transition-colors">
              Home
            </Link>
            <Link href="#activities" className="text-slate-400 hover:text-slate-200 transition-colors">
              Activities
            </Link>
            <Link href="/services" className="text-slate-400 hover:text-slate-200 transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-slate-400 hover:text-slate-200 transition-colors">
              About
            </Link>
            <Link href="/admin" className="text-slate-400 hover:text-slate-200 transition-colors">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-400 hover:text-slate-200" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-slate-800">
            <Link href="/" className="block px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors">
              Home
            </Link>
            <Link href="#activities" className="block px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors">
              Activities
            </Link>
            <Link href="/services" className="block px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors">
              Services
            </Link>
            <Link href="/about" className="block px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors">
              About
            </Link>
            <Link href="/admin" className="block px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors">
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}