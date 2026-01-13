'use client'

import { VideoCameraIcon, MicrophoneIcon, MusicalNoteIcon, HeartIcon, SparklesIcon, ChatBubbleLeftRightIcon, TrophyIcon, UsersIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  const stats = [
    { label: 'Total Followers', value: '6788', icon: '👥' },
    { label: 'Total Viewers', value: '3.7k', icon: '⏱️' },
    { label: 'Happy Community', value: '100%', icon: '😊' },
    { label: 'Content Created', value: '13', icon: '🎬' },
  ]

  const contentTypes = [
    { icon: '🎧', title: 'ASMR Content', desc: 'Relaxing sounds and whispers for stress relief' },
    { icon: '💬', title: 'Just Chatting', desc: 'Heart-to-heart conversations with the community' },
    { icon: '📚', title: 'Story Times', desc: 'Sharing personal stories and experiences' },
    { icon: '🎨', title: 'Creative Arts', desc: 'Digital art and creative process streams' },
  ]

  const platforms = [
    { name: 'Twitch', icon: '🎮', color: 'from-purple-500 to-purple-700' },
    { name: 'YouTube', icon: '📺', color: 'from-red-500 to-red-700' },
    { name: 'TikTok', icon: '📱', color: 'from-black to-gray-800' },
    { name: 'Discord', icon: '💬', color: 'from-blue-500 to-indigo-600' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-lavender-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 via-amber-400/10 to-purple-400/10" />
        
        {/* Floating Elements */}
        <div className="absolute top-10 left-10 animate-bounce">
          <div className="w-12 h-12 bg-rose-300 rounded-full opacity-20"></div>
        </div>
        <div className="absolute top-20 right-20 animate-pulse">
          <div className="w-8 h-8 bg-amber-300 rounded-full opacity-30"></div>
        </div>
        <div className="absolute bottom-32 left-1/4 animate-bounce delay-300">
          <div className="w-10 h-10 bg-lavender-300 rounded-full opacity-20"></div>
        </div>
        <div className="absolute bottom-20 right-32 animate-pulse delay-700">
          <div className="w-6 h-6 bg-rose-400 rounded-full opacity-40"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-rose-200 to-amber-200 text-rose-800 text-lg font-bold mb-8">
              <SparklesIcon className="w-5 h-5 mr-2" />
              About Sera Celestine
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 font-['Poppins']">
              Hello, I'm{' '}
              <span className="bg-gradient-to-r from-rose-500 via-amber-500 to-purple-500 bg-clip-text text-transparent">
                Sera Celestine
              </span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
              A content creator, streamer, and professional ASMRtist dedicated to creating 
              cozy, positive, and engaging content for everyone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
              
              <Link
                href="#community"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-gray-800 bg-gradient-to-r from-lavender-200 to-blue-200 border-2 border-rose-300 rounded-2xl hover:bg-gradient-to-r hover:from-rose-100 hover:to-lavender-200 transition-all transform hover:-translate-y-1 shadow-lg"
              >
                <UsersIcon className="mr-3 w-6 h-6 text-purple-600" />
                Join Community
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-rose-200 transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-center mb-4">
                <span className="text-3xl mr-3">{stat.icon}</span>
                <div className="text-4xl font-bold bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
              </div>
              <div className="text-center text-sm text-gray-700 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Photo/Image Area */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
                {/* Frame */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 via-amber-400/10 to-purple-400/10 rounded-full animate-pulse"></div>
                
                {/* Photo Container */}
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
                
                {/* Decorations */}
                <div className="absolute -top-6 left-10 bg-white p-3 rounded-full shadow-lg animate-bounce">
                  <MicrophoneIcon className="w-6 h-6 text-rose-500" />
                </div>
                <div className="absolute -bottom-6 right-10 bg-white p-3 rounded-full shadow-lg animate-bounce delay-300">
                  <MusicalNoteIcon className="w-6 h-6 text-amber-500" />
                </div>
              </div>
            </div>
          </div>
          
          {/* About Text */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Poppins']">
              My Story & Vision
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-700">
                Hello everyone! I'm Sera Celestine, a content creator passionate about 
                creating cozy, positive, and engaging experiences for my community. 
                My journey started with a simple desire to share my love for gaming 
                and relaxation techniques with others.
              </p>
              
              <p className="text-lg text-gray-700">
                Over the years, I've developed a unique style that combines gaming 
                streams with ASMR content, creating a safe and comforting space 
                for viewers to relax, have fun, and connect with like-minded people.
              </p>
              
              <div className="bg-gradient-to-r from-rose-50 to-amber-50 p-6 rounded-2xl border-2 border-rose-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
                  <TrophyIcon className="w-6 h-6 text-amber-500 mr-3" />
                  My Mission
                </h3>
                <p className="text-gray-700">
                  To create content that brings joy, comfort, and positivity to 
                  everyone who watches. Whether you're here to game, relax, or 
                  just need someone to talk to, my virtual doors are always open!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Types */}
      <div className="bg-gradient-to-r from-rose-50/70 via-amber-50/70 to-lavender-50/70 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 font-['Poppins']">
              Content I Create
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              From gaming adventures to relaxing ASMR, here's what you can expect 
              from my content!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {contentTypes.map((item, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-2 border-rose-100 transform hover:-translate-y-2 transition-transform duration-300">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platforms */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-['Poppins']">
            Where to Find Me
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Connect with me across different platforms for various types of content!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {platforms.map((platform, index) => (
            <a
              key={index}
              href="#"
              className={`bg-gradient-to-r ${platform.color} p-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 text-white text-center`}
            >
              <div className="text-4xl mb-4">{platform.icon}</div>
              <h3 className="text-xl font-bold mb-2">{platform.name}</h3>
              <p className="text-white/90 text-sm">Follow for exclusive content!</p>
            </a>
          ))}
        </div>
      </div>

      {/* Community Section */}
      <div id="community" className="bg-gradient-to-r from-rose-500/10 to-purple-500/10 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Poppins']">
              Join Our Cozy Community!
            </h2>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-rose-200 shadow-lg">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    Become Part of the Family
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Our community is built on positivity, support, and shared interests. 
                    Join thousands of others who find comfort and joy in our shared experiences.
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      Safe and welcoming environment
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      Exclusive content and events
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      Direct interaction with me
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-3">✓</span>
                      Amazing community members
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-r from-rose-500 to-amber-500 p-1 rounded-2xl shadow-xl">
                  <div className="bg-white p-8 rounded-2xl">
                    <div className="text-5xl mb-4">🌸</div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">
                      Ready to Join?
                    </h4>
                    <p className="text-gray-600 mb-6">
                      Click below to join our Discord community!
                    </p>
                    <Link
                      href="/discord"
                      className="inline-flex items-center justify-center w-full px-6 py-3 text-lg font-bold text-white bg-gradient-to-r from-rose-500 to-amber-500 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
                    >
                      <ChatBubbleLeftRightIcon className="w-5 h-5 mr-3" />
                      Join Discord Server
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-rose-500/20 via-amber-500/20 to-purple-500/20 p-12 rounded-3xl border-2 border-rose-300">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Poppins']">
              Let's Create Amazing Memories Together!
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Whether you're here for gaming, relaxation, or just good company, 
              I'm excited to have you as part of this journey!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://www.tiktok.com/@seraphic_celestine?is_from_webapp=1&sender_device=pc"
                className="px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-rose-500 to-amber-500 rounded-2xl hover:opacity-90 transition-opacity shadow-xl hover:shadow-2xl"
              >
                Start Watching Now
              </Link>
              <Link
                href="/ai-assistant"
                className="px-8 py-4 text-lg font-bold text-gray-800 bg-white border-2 border-rose-300 rounded-2xl hover:bg-rose-50 transition-colors shadow-lg"
              >
                Try Assistant Sera
              </Link>
            </div>
          </div>
          
          {/* Personal Message */}
          <div className="mt-12 p-8 bg-gradient-to-r from-rose-100 to-amber-100 rounded-2xl border-2 border-rose-200">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🎤</span>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-800">From Sera with love,</p>
                <p className="text-gray-600">Thank you for being here! 💖</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "Every day is a new opportunity to create something beautiful, 
              share laughter, and build connections. I'm grateful for each and 
              every one of you who joins me on this incredible journey!"
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}