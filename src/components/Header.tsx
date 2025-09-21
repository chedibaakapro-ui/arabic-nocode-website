'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#14130c]/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-[#e8e5e3] text-lg font-medium hover:opacity-80 transition-opacity">
              عالم النوكود
            </Link>

            {/* Hamburger Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex flex-col gap-1 p-2 hover:opacity-80 transition-opacity"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-0.5 bg-[#e8e5e3] transition-transform duration-200" />
              <div className="w-6 h-0.5 bg-[#e8e5e3] transition-transform duration-200" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#14130c] transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="h-full flex flex-col items-center justify-center space-y-8">
          <nav className="text-center space-y-6">
            <a
              href="#"
              className="block text-2xl font-light text-[#e8e5e3] hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              الرئيسية
            </a>
            <a
              href="#"
              className="block text-2xl font-light text-[#e8e5e3] hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              المقالات
            </a>
            <a
              href="#"
              className="block text-2xl font-light text-[#e8e5e3] hover:opacity-70 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              أعرف أكثر
            </a>
          </nav>
        </div>
      </div>
    </>
  )
}
