'use client'

import Link from 'next/link'
import { SparklesIcon, HeartIcon, StarIcon, PlayIcon, ChatBubbleLeftIcon, MicrophoneIcon, VideoCameraIcon, MusicalNoteIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50 to-lavender-100 min-h-screen">
      {/* Dekorasi elemen */}
      <div className="absolute top-10 left-10 animate-bounce">
        <div className="w-12 h-12 bg-rose-300 rounded-full opacity-20"></div>
      </div>
      <div className="absolute top-20 right-20 animate-pulse">
        <div className="w-8 h-8 bg-amber-300 rounded-full opacity-30"></div>
      </div>
      <div className="absolute bottom-32 left-1/4 animate-bounce delay-300">
        <div className="w-10 h-10 bg-lavender-300 rounded-full opacity-20"></div>
      </div>
      
      {/* Elemen floating */}
      <div className="absolute top-35 left-4 animate-float text-4xl">🎤</div>
      <div className="absolute top-60 right-40 animate-float delay-1000 text-4xl">🎮</div>
      <div className="absolute bottom-40 left-40 animate-float delay-500 text-4xl">✨</div>
      <div className="absolute bottom-60 right-20 animate-float delay-1500 text-4xl">💫</div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite alternate;
        }
        @keyframes glow {
          from { box-shadow: 0 0 20px rgba(251, 146, 60, 0.3); }
          to { box-shadow: 0 0 30px rgba(251, 146, 60, 0.5); }
        }
        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
      `}</style>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Bagian kiri - Konten teks */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            <div className="inline-flex items-center px-5 py-3 rounded-full bg-gradient-to-r from-rose-200 to-amber-200 text-rose-800 text-lg font-bold mb-8 transform hover:scale-105 transition-transform duration-300 animate-wiggle">
              <SparklesIcon className="w-5 h-5 mr-2" />
              Welcome to My World! 🌸
            </div>
            
            <h1 className="text-5xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight font-['Poppins']">
              Hey! I'm{' '}
              <span className="bg-gradient-to-r from-rose-500 via-amber-500 to-purple-500 bg-clip-text text-transparent">
                Sera Celestine
              </span>
            </h1>
            
            <p className="text-2xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
              Content Creator • Streamer • Professional ASMRtist
              <br />
              <span className="text-lg text-gray-600 mt-2 block">
                "Let's create cozy vibes together! 🍵✨"
              </span>
            </p>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              Join me for gaming streams, relaxing ASMR sessions, and heartfelt conversations. 
              Every moment here is meant to bring warmth and positivity to your day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              <Link
                // HAPUS tanda "/" di depan https
                href="https://www.tiktok.com/@seraphic_celestine?is_from_webapp=1&sender_device=pc"
                // Tambahkan target="_blank" agar membuka di tab baru
                target="_blank"
                // Tambahkan rel="noopener noreferrer" untuk keamanan link eksternal
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-rose-500 to-amber-500 rounded-2xl hover:opacity-90 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 animate-glow"
              >
                <VideoCameraIcon className="mr-3 w-6 h-6" />
                Watch Stream
                <HeartIcon className="ml-3 w-6 h-6 group-hover:animate-pulse" />
              </Link>
              
              <Link
                href="/ai-assistant"
                className="group inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-gray-800 bg-gradient-to-r from-lavender-200 to-rose-100 border-2 border-rose-300 rounded-2xl hover:bg-gradient-to-r hover:from-rose-100 hover:to-lavender-200 transition-all transform hover:-translate-y-1 shadow-lg"
              >
                <StarIcon className="mr-3 w-6 h-6 text-amber-500" />
                Start Chat Now!!
              </Link>
            </div>
            
            {/* Social Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-2xl">
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-rose-200 transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-center">
                  <div className="text-4xl font-bold text-rose-500 mb-2">6788</div>
                  <div className="text-2xl ml-2">❤️</div>
                </div>
                <div className="text-sm text-gray-700 font-semibold">TikTok Followers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-amber-200 transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-center">
                  <div className="text-4xl font-bold text-amber-500 mb-2">24/7</div>
                  <div className="text-2xl ml-2">☕️</div>
                </div>
                <div className="text-sm text-gray-700 font-semibold">Cozy Vibes</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-purple-200 transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-center">
                  <div className="text-4xl font-bold text-purple-500 mb-2">1240</div>
                  <div className="text-2xl ml-2">👑</div>
                </div>
                <div className="text-sm text-gray-700 font-semibold">YouTube Subsribers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-blue-200 transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-center">
                  <div className="text-4xl font-bold text-blue-500 mb-2">ASMR</div>
                  <div className="text-2xl ml-2">🎧</div>
                </div>
                <div className="text-sm text-gray-700 font-semibold">Specialist</div>
              </div>
            </div>
          </div>
          
          {/* Bagian kanan - Foto dan Elemen Interaktif */}
          <div className="lg:w-1/2 relative flex justify-evenly mt-12 lg:mt-0">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Frame untuk foto */}
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 via-amber-400/10 to-purple-400/10 rounded-full animate-pulse"></div>
              
              {/* Container foto dengan efek khusus */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Frame dekoratif */}
                <div className="absolute inset-0 border-8 border-transparent rounded-full p-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-300/20 via-amber-300/20 to-purple-300/20 blur-lg"></div>
                </div>
                
                {/* Area Foto - GANTI DI SINI */}
                <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                  {/* 
                    INI TEMPAT UNTUK FOTO ANDA:
                    Ganti bagian ini dengan foto Sera Celestine atau foto yang Anda inginkan
                  */}
                  
                  {/* Option 1: Menggunakan placeholder dengan latar belakang gradient */}
                  <Image
                      src="/sera.png"  // Ganti dengan path foto Anda
                      alt="sera"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                </div>
                
                {/* Elemen dekoratif mengambang */}
                <div className="absolute -top-6 left-10 bg-white p-3 rounded-full shadow-lg animate-bounce">
                  <MicrophoneIcon className="w-6 h-6 text-rose-500" />
                </div>
                <div className="absolute -bottom-6 right-10 bg-white p-3 rounded-full shadow-lg animate-bounce delay-300">
                  <MusicalNoteIcon className="w-6 h-6 text-amber-500" />
                </div>
                <div className="absolute top-1/2 -left-6 bg-white p-3 rounded-full shadow-lg animate-bounce delay-500">
                  <VideoCameraIcon className="w-6 h-6 text-purple-500" />
                </div>
                <div className="absolute top-1/2 -right-6 bg-white p-3 rounded-full shadow-lg animate-bounce delay-700">
                  <ChatBubbleLeftIcon className="w-6 h-6 text-blue-500" />
                </div>
                
                {/* Chat bubble */}
                <div className="absolute -top-20 -right-10 bg-white p-4 rounded-3xl rounded-br-none shadow-xl animate-bounce">
                  <div className="flex items-center">
                    <ChatBubbleLeftIcon className="w-5 h-5 text-rose-500 mr-2" />
                    <span className="text-gray-800 font-bold">Hello there! 👋</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Live now on Twitch!</div>
                </div>
              </div>
              
              {/* Social links di bawah foto */}
              <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center hover:bg-rose-200 transition-colors shadow-lg">
                    <span className="text-rose-600">🎮</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors shadow-lg">
                    <span className="text-amber-600">📱</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors shadow-lg">
                    <span className="text-purple-600">🎵</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors shadow-lg">
                    <span className="text-blue-600">📺</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bagian Konten */}
        <div className="mt-32 bg-gradient-to-r from-rose-50/70 via-amber-50/70 to-lavender-50/70 rounded-3xl p-8 backdrop-blur-sm border-2 border-rose-100">
          <div className="text-center">
            <div className="text-2xl md:text-3xl text-gray-800 font-bold mb-8 font-['Poppins']">
              🌸 What I Love To Create 🌸
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/90 p-8 rounded-2xl shadow-lg border-2 border-rose-100 transform hover:-translate-y-2 transition-transform">
                <div className="text-5xl mb-4">🎮</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Gaming Streams</h3>
                <p className="text-gray-600">Cozy gaming sessions with chill vibes and fun interactions</p>
              </div>
              <div className="bg-white/90 p-8 rounded-2xl shadow-lg border-2 border-amber-100 transform hover:-translate-y-2 transition-transform">
                <div className="text-5xl mb-4">🎧</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">ASMR Content</h3>
                <p className="text-gray-600">Relaxing sounds and whispers to help you unwind</p>
              </div>
              <div className="bg-white/90 p-8 rounded-2xl shadow-lg border-2 border-purple-100 transform hover:-translate-y-2 transition-transform">
                <div className="text-5xl mb-4">💬</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Just Chatting</h3>
                <p className="text-gray-600">Heart-to-heart conversations and community bonding</p>
              </div>
            </div>
            
            {/* CTA untuk follow */}
            <div className="mt-12">
              <Link
                href="https://www.tiktok.com/@seraphic_celestine?is_from_webapp=1&sender_device=pc"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-rose-500 to-purple-500 rounded-full hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <HeartIcon className="mr-3 w-5 h-5" />
                Follow My Journey
                <SparklesIcon className="ml-3 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        
        
      </div>
    </div>
  )
}