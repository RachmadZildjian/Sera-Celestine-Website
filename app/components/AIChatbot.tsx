'use client'

import { useState, useRef, useEffect } from 'react'
import { SparklesIcon, MicrophoneIcon, HeartIcon, FireIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, ServerIcon, WifiIcon } from '@heroicons/react/24/solid'

interface Message {
  role: string
  content: string
}

interface APIStatus {
  message: string
  status: string
  api_provider: string
  model: string
  timestamp: string
}

export default function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Hey there! 👋 I\'m Sera Celestine, your virtual companion!\n\nChoose my mode:\n\n**🎭 Brutal Mode** 🔥 - Straightforward, honest, no sugar-coating!\n**🌸 Seiso Mode** 🌸 - Sweet, gentle, and super supportive!\n\nWhich version would you like to chat with today?' 
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<'brutal' | 'seiso'>('seiso')
  const [apiStatus, setApiStatus] = useState<APIStatus | null>(null)
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking')
  const [responseSource, setResponseSource] = useState<'groq-api' | 'fallback'>('groq-api')
  const messagesEndRef = useRef<null | HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Check API status saat halaman dimuat
  useEffect(() => {
    const checkApiStatus = async () => {
      setConnectionStatus('checking')
      try {
        const response = await fetch('/api/sera-chat')
        if (response.ok) {
          const data: APIStatus = await response.json()
          setApiStatus(data)
          setConnectionStatus('connected')
        } else {
          setConnectionStatus('disconnected')
        }
      } catch {
        setConnectionStatus('disconnected')
      }
    }
    checkApiStatus()
  }, [])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    const newMessages = [...messages, { role: 'user', content: userMessage }]
    setMessages(newMessages)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/sera-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages,
          mode: mode
        })
      })

      const data = await response.json()

      if (data.success) {
        setResponseSource(data.provider === 'Groq AI' ? 'groq-api' : 'fallback')
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.response 
        }])
      } else {
        // Fallback ke respons lokal
        setResponseSource('fallback')
        const fallbackResponse = generateFallbackResponse(mode)
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: fallbackResponse 
        }])
      }
      
    } catch (error) {
      console.error('Chat error:', error)
      setResponseSource('fallback')
      const fallbackResponse = generateFallbackResponse(mode)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: fallbackResponse 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const generateFallbackResponse = (mode: 'brutal' | 'seiso'): string => {
    if (mode === 'brutal') {
      const brutalResponses = [
        "Listen, let's be real here. You're overcomplicating things. Just go for it! 🔥",
        "Honest talk? You're procrastinating. Stop making excuses and just do it already! 💥",
        "Truth bomb: You already know the answer. Stop seeking validation and trust yourself! 💪",
        "No sugar-coating: That idea needs work. Go back to the drawing board and improve it! 🎯",
        "Straight up: You're worrying too much about what others think. Focus on yourself! 👑",
        "Brutal honesty: Not your best work. But you can fix it. Get to work! 🔧"
      ]
      return brutalResponses[Math.floor(Math.random() * brutalResponses.length)]
    } else {
      const seisoResponses = [
        "That's such a wonderful thought! I believe in you and know you can do amazing things! 🌸",
        "You're doing great! Remember to take breaks and be kind to yourself today! 💕",
        "What a lovely idea! I think that shows how creative and thoughtful you are! ✨",
        "You're not alone in feeling that way. Take a deep breath, and let's figure it out together! 🫂",
        "Your feelings are completely valid. Would you like to talk more about it? I'm here for you! 🥰",
        "That sounds challenging, but I know you have the strength to overcome it! Keep going! 💪"
      ]
      return seisoResponses[Math.floor(Math.random() * seisoResponses.length)]
    }
  }

  const quickQuestions = mode === 'brutal' ? [
    "Tell me the honest truth",
    "What's my biggest weakness?",
    "Be brutally honest about my idea",
    "Am I overthinking this?",
    "Give it to me straight",
    "No sugar-coating, please"
  ] : [
    "I need some encouragement",
    "Can you cheer me up?",
    "What are my strengths?",
    "I'm feeling anxious today",
    "Help me feel better",
    "Send positive vibes please"
  ]

  const handleQuickQuestion = async (question: string) => {
    setInput(question)
    setTimeout(() => {
      handleSend()
    }, 100)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-lavender-50 rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto border-2 border-rose-200">
      {/* Header dengan Mode Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-xl ${
            mode === 'brutal' 
              ? 'bg-gradient-to-r from-rose-600 via-red-600 to-pink-600' 
              : 'bg-gradient-to-r from-lavender-400 via-blue-300 to-purple-300'
          }`}>
            <span className="text-2xl">
              {mode === 'brutal' ? '🔥' : '🌸'}
            </span>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-rose-300 flex items-center justify-center shadow-lg">
              <span className="text-sm">🎤</span>
            </div>
          </div>
          <div>
            <h2 className={`text-3xl font-bold font-['Poppins'] ${
              mode === 'brutal' ? 'text-rose-800' : 'text-blue-800'
            }`}>
              Sera Celestine
            </h2>
            <p className="text-gray-600 flex items-center">
              <span className="mr-2">{mode === 'brutal' ? '🔥 Brutal Mode' : '🌸 Seiso Mode'}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-white/80">
                {mode === 'brutal' ? 'No Filter' : 'Sweet Mode'}
              </span>
            </p>
          </div>
        </div>
        
        {/* Mode Toggle */}
        <div className="bg-gradient-to-r from-rose-100 to-amber-100 p-2 rounded-2xl inline-flex border border-rose-200 shadow-lg">
          <button
            onClick={() => setMode('seiso')}
            className={`px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-3 ${
              mode === 'seiso' 
                ? 'bg-gradient-to-r from-lavender-300 to-blue-300 text-white shadow-lg scale-105' 
                : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <HeartIcon className="w-5 h-5" />
            Seiso Mode
          </button>
          <button
            onClick={() => setMode('brutal')}
            className={`px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-3 ${
              mode === 'brutal' 
                ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-lg scale-105' 
                : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <FireIcon className="w-5 h-5" />
            Brutal Mode
          </button>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="flex items-center justify-between mb-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-rose-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className={`w-4 h-4 rounded-full ${
            connectionStatus === 'connected' ? 'bg-green-500' :
            connectionStatus === 'disconnected' ? 'bg-red-500' :
            'bg-yellow-500 animate-pulse'
          }`}></div>
          <div>
            <span className="font-bold text-gray-800 text-lg flex items-center gap-2">
              {connectionStatus === 'connected' ? 'Sera is Online! ✨' : 
               connectionStatus === 'disconnected' ? 'Sera is Offline' : 
               'Connecting to AI...'}
              <span className={`text-xs px-2 py-1 rounded-full ${
                responseSource === 'groq-api' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {responseSource === 'groq-api' ? 'Groq AI' : 'Local AI'}
              </span>
            </span>
            <p className="text-sm text-gray-600">
              {mode === 'brutal' 
                ? 'Straight talk mode activated. No filters, just honesty! 💥' 
                : 'Sweet mode activated. All the love and support you need! 🌸'}
            </p>
            {apiStatus && (
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                {connectionStatus === 'connected' ? (
                  <>
                    <WifiIcon className="w-3 h-3 text-green-500" />
                    <span>Connected to {apiStatus.model}</span>
                  </>
                ) : (
                  <>
                    <WifiIcon className="w-3 h-3 text-red-500" />
                    <span>Using offline mode</span>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setMessages([{ 
                role: 'assistant', 
                content: 'Hey there! 👋 I\'m Sera Celestine, your virtual companion!\n\nChoose my mode:\n\n**🎭 Brutal Mode** 🔥 - Straightforward, honest, no sugar-coating!\n**🌸 Seiso Mode** 🌸 - Sweet, gentle, and super supportive!\n\nWhich version would you like to chat with today?' 
              }])
            }}
            className="text-sm text-gray-600 hover:text-rose-600 px-4 py-2 rounded-lg hover:bg-rose-50 transition-colors flex items-center gap-2"
          >
            <SparklesIcon className="w-4 h-4" />
            New Chat
          </button>
          <button className="text-sm text-gray-600 hover:text-rose-600 px-4 py-2 rounded-lg hover:bg-rose-50 transition-colors flex items-center gap-2">
            <MicrophoneIcon className="w-4 h-4" />
            Voice
          </button>
        </div>
      </div>
      
      {/* Chat Container */}
      <div className="h-[400px] overflow-y-auto mb-6 rounded-2xl border-2 border-rose-200 bg-white/50 backdrop-blur-sm p-6 shadow-inner">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-8 ${msg.role === 'user' ? 'text-right' : ''}`}>
            <div className={`inline-flex max-w-[85%] ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                msg.role === 'user' 
                  ? 'ml-4 bg-gradient-to-r from-amber-400 to-orange-400' 
                  : mode === 'brutal'
                    ? 'mr-4 bg-gradient-to-r from-rose-600 to-red-600'
                    : 'mr-4 bg-gradient-to-r from-lavender-400 to-blue-400'
              }`}>
                <span className="text-white text-lg">
                  {msg.role === 'user' ? '👤' : mode === 'brutal' ? '🔥' : '🌸'}
                </span>
              </div>
              
              {/* Message Bubble */}
              <div className={`rounded-2xl p-5 shadow-md ${
                msg.role === 'user' 
                  ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-gray-800 border-2 border-amber-300' 
                  : mode === 'brutal'
                    ? 'bg-gradient-to-r from-rose-100 to-red-100 text-gray-800 border-2 border-rose-300'
                    : 'bg-gradient-to-r from-lavender-100 to-blue-100 text-gray-800 border-2 border-lavender-300'
              }`}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed font-medium">{msg.content}</div>
                <div className={`flex items-center gap-2 mt-3 ${
                  msg.role === 'user' ? 'justify-end' : ''
                }`}>
                  <div className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    msg.role === 'user' 
                      ? 'bg-amber-200 text-amber-800' 
                      : mode === 'brutal'
                        ? 'bg-rose-200 text-rose-800'
                        : 'bg-lavender-200 text-blue-800'
                  }`}>
                    {msg.role === 'user' ? 'You' : mode === 'brutal' ? 'Sera (Brutal)' : 'Sera (Seiso)'}
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
              mode === 'brutal'
                ? 'bg-gradient-to-r from-rose-600 to-red-600'
                : 'bg-gradient-to-r from-lavender-400 to-blue-400'
            }`}>
              <span className="text-white">
                {mode === 'brutal' ? '🔥' : '🌸'}
              </span>
            </div>
            <div className={`rounded-2xl p-5 border-2 ${
              mode === 'brutal'
                ? 'bg-gradient-to-r from-rose-100 to-red-100 border-rose-300'
                : 'bg-gradient-to-r from-lavender-100 to-blue-100 border-lavender-300'
            }`}>
              <div className="flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    mode === 'brutal' ? 'bg-rose-500' : 'bg-blue-500'
                  }`}></div>
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    mode === 'brutal' ? 'bg-rose-500' : 'bg-blue-500'
                  }`} style={{animationDelay: '0.2s'}}></div>
                  <div className={`w-2 h-2 rounded-full animate-bounce ${
                    mode === 'brutal' ? 'bg-rose-500' : 'bg-blue-500'
                  }`} style={{animationDelay: '0.4s'}}></div>
                </div>
                <span className={`text-sm font-medium ${
                  mode === 'brutal' ? 'text-rose-700' : 'text-blue-700'
                }`}>
                  {mode === 'brutal' 
                    ? 'Thinking of the most honest response...' 
                    : 'Thinking of the sweetest response...'}
                </span>
                {responseSource === 'groq-api' && (
                  <div className="ml-2 flex items-center gap-1">
                    <ServerIcon className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-600">Groq AI</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-3 h-3 rounded-full ${
            mode === 'brutal' ? 'bg-rose-500' : 'bg-blue-500'
          }`}></div>
          <p className="text-sm font-bold text-gray-700 flex items-center gap-2">
            <ChatBubbleLeftRightIcon className="w-4 h-4" />
            Quick Starters:
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question)}
              className={`text-sm px-5 py-3 rounded-xl transition-all font-medium border-2 ${
                mode === 'brutal'
                  ? 'bg-white text-rose-700 border-rose-300 hover:bg-rose-50 hover:border-rose-400 hover:shadow-lg hover:scale-105'
                  : 'bg-white text-blue-700 border-lavender-300 hover:bg-lavender-50 hover:border-blue-400 hover:shadow-lg hover:scale-105'
              }`}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'brutal' 
              ? "Ask me anything... I'll give you the honest truth! 💥" 
              : "Share your thoughts... I'm here to listen and support! 🌸"}
            className={`w-full text-black border-2 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 transition-all text-base ${
              mode === 'brutal'
                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
                : 'border-lavender-300 focus:border-blue-500 focus:ring-blue-100'
            }`}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />
          <div className="absolute right-4 top-4 text-gray-400 text-sm flex items-center gap-2">
            <span>⏎ Enter to send</span>
          </div>
        </div>
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className={`px-10 py-4 rounded-2xl transition-all flex items-center gap-3 font-bold shadow-xl ${
            mode === 'brutal'
              ? 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 disabled:from-rose-300 disabled:to-red-300'
              : 'bg-gradient-to-r from-lavender-500 to-blue-500 hover:from-lavender-600 hover:to-blue-600 disabled:from-lavender-300 disabled:to-blue-300'
          } text-white disabled:cursor-not-allowed disabled:opacity-60 hover:scale-105 active:scale-95`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>{mode === 'brutal' ? 'Processing...' : 'Thinking...'}</span>
            </>
          ) : (
            <>
              <span>Send</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </>
          )}
        </button>
      </div>

      {/* Footer Info */}
      <div className="mt-8 pt-8 border-t-2 border-rose-200 text-center">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600">Safe Space</span>
            </div>
            <div className={`flex items-center gap-2 ${
              responseSource === 'groq-api' ? 'text-green-600' : 'text-yellow-600'
            }`}>
              <ServerIcon className="w-5 h-5" />
              <span className="text-sm">
                {responseSource === 'groq-api' ? 'Powered by Groq AI' : 'Using Local AI'}
              </span>
            </div>
          </div>
          
          <p className="text-xs text-gray-500">
            {mode === 'brutal' 
              ? '💥 Brutal Mode • Honest Feedback • No Sugar-coating • Still Coming from a Place of Care' 
              : '🌸 Seiso Mode • Gentle Support • Positive Vibes • Always Here for You'}
          </p>
          
          <div className="text-xs text-gray-400">
            © Sera Celestine 2024 • Virtual Companion
          </div>
        </div>
        
        {/* Mode Description */}
        <div className={`mt-6 p-4 rounded-xl border-2 ${
          mode === 'brutal' 
            ? 'bg-gradient-to-r from-rose-50 to-red-50 border-rose-300' 
            : 'bg-gradient-to-r from-lavender-50 to-blue-50 border-lavender-300'
        }`}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700">
              {mode === 'brutal' 
                ? '🔥 Brutal Mode: I\'ll give you straightforward, honest feedback. Perfect for when you need real talk!' 
                : '🌸 Seiso Mode: I\'ll be sweet, supportive, and gentle. Perfect for when you need comfort!'}
            </p>
            <span className={`text-xs px-2 py-1 rounded-full ${
              connectionStatus === 'connected' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {connectionStatus === 'connected' ? 'AI Connected' : 'Offline Mode'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}