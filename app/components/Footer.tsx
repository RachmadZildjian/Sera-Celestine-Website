export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50 to-lavender-50 border-t-4 border-rose-300 mt-20">
      {/* Dekorasi elemen */}
      <div className="absolute -top-6 left-1/4 animate-bounce">
        <div className="w-8 h-8 bg-rose-300 rounded-full opacity-20"></div>
      </div>
      <div className="absolute top-10 right-1/3 animate-pulse">
        <div className="w-6 h-6 bg-amber-300 rounded-full opacity-30"></div>
      </div>
      <div className="absolute bottom-10 left-10 animate-bounce delay-300">
        <div className="w-10 h-10 bg-lavender-300 rounded-full opacity-20"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Header footer dengan tema Sera */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full flex items-center justify-center shadow-xl">
                {/* Microphone icon untuk representasi Sera */}
                <div className="relative">
                  <div className="text-3xl text-white">🎤</div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-rose-600 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">✨</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r from-amber-300 to-yellow-300 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-sm">🎮</span>
              </div>
            </div>
            <div className="ml-6">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-500 via-amber-500 to-purple-500 bg-clip-text text-transparent font-['Poppins']">
                Sera Celestine
              </h2>
              <p className="text-gray-600 text-lg mt-2">Creating Cozy Moments Together ✨</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About Sera */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-rose-200 transform hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-amber-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">🌸</span>
              </div>
              <span className="text-xl font-bold text-gray-800 font-['Poppins']">Sera's World</span>
            </div>
            <p className="text-gray-600 text-sm">
              "Let's create cozy memories together! Whether it's gaming, ASMR, or just chatting, 
              every moment is special. Join me in this journey! 🎮✨"
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-amber-200 transform hover:-translate-y-1 transition-transform duration-300">
            <h3 className="font-bold text-lg mb-4 text-gray-800 flex items-center">
              <span className="mr-2">🔗</span> 
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-600 hover:text-rose-500 transition-colors flex items-center group">
                  <span className="mr-3">🏠</span>
                  <span className="group-hover:font-bold border-b border-transparent group-hover:border-rose-300">Home</span>
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@seraphic_celestine?is_from_webapp=1&sender_device=pc" className="text-gray-600 hover:text-rose-500 transition-colors flex items-center group">
                  <span className="mr-3">📺</span>
                  <span className="group-hover:font-bold border-b border-transparent group-hover:border-rose-300">Live Stream</span>
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@seraphic_celestine?si=OrYrEHZlNDlgT7dh" className="text-gray-600 hover:text-rose-500 transition-colors flex items-center group">
                  <span className="mr-3">🎧</span>
                  <span className="group-hover:font-bold border-b border-transparent group-hover:border-rose-300">ASMR Archive</span>
                </a>
              </li>
              <li>
                <a href="/ai-assistant" className="text-gray-600 hover:text-rose-500 transition-colors flex items-center group">
                  <span className="mr-3">🤖</span>
                  <span className="group-hover:font-bold border-b border-transparent group-hover:border-rose-300">Assistant Sera</span>
                </a>
              </li>
            </ul>
          </div>
          
          {/* Content Type */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-purple-200 transform hover:-translate-y-1 transition-transform duration-300">
            <h3 className="font-bold text-lg mb-4 text-gray-800 flex items-center">
              <span className="mr-2">🎯</span>
              Content Type
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-600 hover:text-amber-500 transition-colors cursor-pointer">
                <span className="mr-3">🎧</span>
                <span>Relaxing ASMR</span>
              </li>
              <li className="flex items-center text-gray-600 hover:text-amber-500 transition-colors cursor-pointer">
                <span className="mr-3">💬</span>
                <span>Just Chatting Sessions</span>
              </li>
            </ul>
          </div>
          
          {/* Connect */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border-2 border-lavender-200 transform hover:-translate-y-1 transition-transform duration-300">
            <h3 className="font-bold text-lg mb-4 text-gray-800 flex items-center">
              <span className="mr-2">📞</span>
              Let's Connect!
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-600 hover:text-purple-500 transition-colors">
                <span className="mr-3">✉️</span>
                <span className="truncate">contact@seracelestine.com</span>
              </li>
              <li className="flex items-center text-gray-600 hover:text-purple-500 transition-colors">
                <span className="mr-3">🏢</span>
                <span>Business Inquiries Only</span>
              </li>
              <li className="flex items-center text-gray-600">
                <span className="mr-3">⏰</span>
                <span>Stream Schedule: Just stay toon</span>
              </li>
              <li className="flex items-center mt-6 space-x-4">
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-rose-100 to-rose-200 rounded-full flex items-center justify-center hover:from-rose-200 hover:to-rose-300 transition-all shadow-lg transform hover:scale-110 duration-300">
                  <span className="text-rose-600 text-xl">🎮</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-amber-100 to-amber-200 rounded-full flex items-center justify-center hover:from-amber-200 hover:to-amber-300 transition-all shadow-lg transform hover:scale-110 duration-300">
                  <span className="text-amber-600 text-xl">📱</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full flex items-center justify-center hover:from-purple-200 hover:to-purple-300 transition-all shadow-lg transform hover:scale-110 duration-300">
                  <span className="text-purple-600 text-xl">🎵</span>
                </a>
                <a href="#" className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center hover:from-blue-200 hover:to-blue-300 transition-all shadow-lg transform hover:scale-110 duration-300">
                  <span className="text-blue-600 text-xl">📺</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Newsletter */}
        <div className="bg-gradient-to-r from-rose-400/10 via-amber-400/10 to-purple-400/10 p-8 rounded-2xl mb-12 text-center border-2 border-rose-300/30 backdrop-blur-sm">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 font-['Poppins']">
            💌 Join the Cozy Community!
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Get notified about upcoming streams, exclusive content, and cozy updates straight to your inbox.
            No spam, just good vibes! ✨
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your cozy email address..." 
              className="flex-grow px-6 py-4 rounded-full border-2 border-rose-300 focus:outline-none focus:border-rose-500 bg-white shadow-sm text-gray-700"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-full font-bold hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300">
              Stay Cozy! 🌸
            </button>
          </div>
        </div>
        
        {/* Copyright & Legal */}
        <div className="border-t-2 border-rose-200 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <p className="text-gray-600 mb-4 md:mb-0 text-sm md:text-base">
              © {new Date().getFullYear()} <span className="font-bold text-rose-500">Sera Celestine</span>. 
              All cozy moments reserved. Made with ☕️ & 💖
            </p>
            <div className="flex items-center space-x-6">
              <a href="/privacy" className="text-white-600 hover:text-rose-500 transition-colors text-sm font-medium">
                Standar & Ketentuan Privasi Belaku
              </a>
            </div>
          </div>
          
          {/* Final Message */}
          <div className="mt-8 p-6 bg-gradient-to-r from-rose-100/50 to-amber-100/50 rounded-2xl border border-rose-200 max-w-2xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="text-3xl">🎮</div>
              <div>
                <p className="text-gray-700 font-medium">
                  "Thank you for being part of this amazing community! Your support means everything. 
                  Let's continue creating cozy memories together! 🥰"
                </p>
                <p className="text-sm text-gray-600 mt-2">- Sera Celestine</p>
              </div>
              <div className="text-3xl">✨</div>
            </div>
          </div>
          
          {/* Streaming Platforms */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Streaming On:</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-sm">Twitch</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-sm">YouTube</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-sm">TikTok</span>
            <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-sm">Discord</span>
          </div>
        </div>
      </div>
      
      {/* Additional floating elements at bottom */}
      <div className="absolute bottom-20 right-20 animate-pulse delay-1000">
        <div className="w-8 h-8 bg-gradient-to-r from-amber-200 to-yellow-200 rounded-full opacity-40"></div>
      </div>
      <div className="absolute bottom-40 right-40 animate-float delay-1500 text-2xl">🎧</div>
      <div className="absolute bottom-60 left-40 animate-float delay-500 text-2xl">🎵</div>
    </footer>
  )
}