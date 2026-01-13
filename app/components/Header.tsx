'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { VideoCameraIcon, MicrophoneIcon, MusicalNoteIcon, ChatBubbleLeftIcon, SparklesIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'ASMR Archive', href: 'https://youtube.com/@seraphic_celestine?si=fxMmTySy1OBr0Veh', icon: '🎧' },
    { name: 'Assistant Sera', href: '/ai-assistant', icon: '🤖' },
    { name: 'About', href: '/about', icon: '🌸' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-rose-200 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              href="/" 
              className="flex items-center space-x-3 group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <span className="text-white text-2xl">🎤</span>
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white">✨</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 via-amber-600 to-purple-600 bg-clip-text text-transparent font-['Poppins']">
                  Sera Celestine
                </span>
                <span className="text-xs text-gray-500 font-medium">Content Creator & Streamer</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  pathname === item.href
                    ? 'bg-gradient-to-r from-rose-100 to-amber-100 text-rose-700 border border-rose-300 shadow-sm'
                    : 'text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-amber-50 hover:text-rose-600 hover:scale-105'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.name}
                {item.name === 'Live Stream' && (
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full animate-pulse">
                    LIVE
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-4">
            <Link
              href="/stream"
              className="hidden sm:block px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-bold rounded-full shadow-lg"
            >
              <span className="flex items-center">
                <VideoCameraIcon className="w-4 h-4 mr-2" />
                Watch Live
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-rose-600 transition-colors"
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-8 h-8" />
              ) : (
                <Bars3Icon className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-rose-100 bg-gradient-to-b from-white to-rose-50/50 rounded-b-2xl shadow-xl">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-6 py-4 rounded-xl text-base font-medium transition-all ${
                    pathname === item.href
                      ? 'bg-gradient-to-r from-rose-100 to-amber-100 text-rose-700 border border-rose-300'
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-amber-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  {item.name}
                  {item.name === 'Live Stream' && (
                    <span className="ml-auto px-3 py-1 bg-red-500 text-white text-xs rounded-full animate-pulse">
                      LIVE NOW
                    </span>
                  )}
                </Link>
              ))}
              

              
              {/* Social links mobile */}
              <div className="flex justify-center space-x-4 mt-8 px-6">
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-rose-100 to-rose-200 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-rose-600 text-xl">🎮</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-amber-100 to-amber-200 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-amber-600 text-xl">📱</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-purple-600 text-xl">🎵</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-blue-600 text-xl">📺</span>
                </a>
              </div>
              
              {/* Stream status mobile */}
              <div className="mt-6 px-6 py-4 bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl border border-rose-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-800">Current Status</p>
                    <p className="text-sm text-gray-600">Streaming: Cozy Gaming Session</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm font-bold text-red-600">LIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}