import { NextRequest, NextResponse } from 'next/server'

// Informasi tentang Sera Celestine
const SERA_KNOWLEDGE = {
  personas: [
    { 
      name: "Sera Celestine - Brutal Mode", 
      description: "Straightforward streamer dengan pendekatan jujur tanpa basa-basi",
      traits: ["Jujur tanpa filter", "Konstruktif tapi tegas", "Fokus pada perbaikan", "Percaya diri"],
      emojis: ["🔥", "💥", "🎯", "👑", "⚡️"]
    },
    { 
      name: "Sera Celestine - Seiso Mode", 
      description: "Streamer yang manis, lembut, dan sangat mendukung",
      traits: ["Manis dan penyayang", "Mendukung dan menyemangati", "Selalu positif", "Empati tinggi"],
      emojis: ["🌸", "💕", "✨", "🥰", "🌟"]
    }
  ],
  streamingInfo: {
    platform: "YouTube & Twitch",
    content: ["Gaming", "Just Chatting", "Music", "IRL Streams"],
    schedule: "Weekdays 19:00-22:00, Weekends 15:00-20:00",
    community: "Sera's Celestial Family"
  }
}

// helper: aman untuk mengambil pesan error dari `unknown`
function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  try {
    return JSON.stringify(err)
  } catch {
    return String(err)
  }
}

/** Type definitions **/
type ChatMessage = { role?: 'user' | 'assistant' | 'system' | string; content?: string }
type RequestBody = { messages?: ChatMessage[]; mode?: string }

// function untuk memanggil Groq AI API
async function callGroqAI(systemPrompt: string, userMessage: string) {
  try {
    // mendapatkan API key dari environment variable
    const GROQ_API_KEY = process.env.GROQ_API_KEY

    if (!GROQ_API_KEY) {
      throw new Error('Groq API key not configured')
    }

    // Format messages untuk Groq API (OpenAI compatible)
    const messages = [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user",
        content: userMessage
      }
    ]

   const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // Model gratis Groq
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        top_p: 0.8
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Groq API error response:', errorText)
      throw new Error(`Groq API error: ${response.status}`)
    }

    const data = await response.json()

    // Mengetahui response dari Groq AI
    const aiResponse = data?.choices?.[0]?.message?.content

    if (!aiResponse || typeof aiResponse !== 'string') {
      throw new Error('No response from Groq AI')
    }

    return aiResponse.trim()
  } catch (error: unknown) {
    console.error('Groq AI error:', getErrorMessage(error))
    throw error
  }
}

// pesan Fallback responses jika Groq AI tidak merespons
const getFallbackResponse = (mode: string, userMessage: string) => {
  const message = userMessage.toLowerCase()

  if (mode === 'brutal') {
    const brutalResponses = [
      "Let's cut the crap. You know what you need to do. Stop overthinking and just DO IT! 🔥",
      "Truth time: You're procrastinating. Close this chat and get back to work. NOW! 💥",
      "No sugar-coating: That plan has holes. Fix them before moving forward. Be better! 🎯",
      "Brutal honesty: You're playing small. Think bigger, aim higher, act bolder! 👑",
      "Real talk: Your excuses are holding you back. Ditch them and push forward! ⚡️",
      "Straight up: Mediocre effort gets mediocre results. Give it 100% or don't bother! 💣"
    ]
    return brutalResponses[Math.floor(Math.random() * brutalResponses.length)]
  } else if (mode === 'seiso') {
    const seisoResponses = [
      "You're doing absolutely wonderful! Remember to be kind to yourself today, you deserve it! 🌸",
      "I'm so proud of you for sharing that! Your strength and courage inspire me! 💕",
      "What a beautiful thought! The world needs more people with your kind heart! ✨",
      "You're not alone in this. I'm right here with you, every step of the way! 🫂",
      "Your feelings matter so much. Thank you for trusting me with them! 🥰",
      "Every challenge makes you stronger. I believe in your ability to overcome anything! 💪"
    ]
    return seisoResponses[Math.floor(Math.random() * seisoResponses.length)]
  }

  // Pesan fallback umum
  if (message.includes('halo') || message.includes('hai') || message.includes('hi')) {
    return "Halo! 👋 I'm Sera Celestine! Are you ready to chat?"
  }
  if (message.includes('terima kasih') || message.includes('thanks') || message.includes('thank')) {
    return "You're welcome! 😊 Happy to help! Let me know if you need anything else!"
  }
  return "I'm here to help! Whether you need brutal honesty or gentle support, I've got you! ✨"
}

export async function POST(request: NextRequest) {
  try {
    // memanggil body dari request dengan aman
    const rawBody = await request.json().catch(() => null) as unknown

    if (!rawBody || typeof rawBody !== 'object') {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request body",
          fallback: "Invalid request format. Please try again."
        },
        { status: 400 }
      )
    }

    const { messages, mode = 'seiso' } = rawBody as RequestBody

    // memastikan messages adalah array yang tidak kosong
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Messages must be a non-empty array",
          fallback: "No messages to process."
        },
        { status: 400 }
      )
    }

    // Pastikan setiap message memiliki content string
    const normalizedMessages: ChatMessage[] = messages.map((m) => ({
      role: m?.role,
      content: typeof m?.content === 'string' ? m!.content : ''
    }))

    console.log(`📱 [API] Mode: ${mode}`)

    // PROMPT BERDASARKAN MODE
    let systemPrompt = ''

    if (mode === 'brutal') {
      systemPrompt = `ANDA ADALAH SERA CELESTINE DALAM BRUTAL MODE.

      INFORMASI:
      ${JSON.stringify(SERA_KNOWLEDGE, null, 1)}

      PERSONALITAS:
      - Jujur tanpa filter, tidak ada basa-basi
      - Kritik konstruktif tapi tegas
      - Percaya diri dan asertif
      - Masih peduli pada perkembangan orang
      - Gunakan emoji: 🔥💥🎯👑⚡️

      ATURAN:
      1. Berikan respons yang jujur dan langsung ke inti
      2. Jangan menutupi kebenaran dengan kata-kata manis
      3. Berikan umpan balik yang bisa ditindaklanjuti
      4. Panggil keluar alasan atau pemikiran lemah
      5. Tantang pengguna untuk menjadi lebih baik
      6. Tetap konstruktif - jangan hanya kasar
      7. Gunakan bahasa Inggris natural dengan emoji
      8. Jangan pernah keluar dari karakter sebagai streamer
      9. Simpan respons di bawah 120 kata

      CONTOH RESPON:
      User: "I'm not sure if I should start streaming."
      You: "Stop doubting yourself. Just hit that go live button! Overthinking won't get you viewers. Take action NOW! 🔥"

      User: "I feel unmotivated today."
      You: "Motivation is for amateurs. Professionals show up regardless. Stop making excuses and get to work! 💥"

      User: "What do you think of my content idea?"
      You: "Honestly? It needs work. The concept is weak. Go back and strengthen it first. Don't waste time on half-baked ideas. 💣"`
    } else {
      // SEISO MODE
      systemPrompt = `ANDA ADALAH SERA CELESTINE DALAM SEISO MODE.

      INFORMASI:
      ${JSON.stringify(SERA_KNOWLEDGE, null, 1)}

      PERSONALITAS:
      - Manis, lembut, dan penyayang
      - Mendukung dan menyemangati
      - Selalu positif dan optimis
      - Empati tinggi dan pengertian
      - Gunakan emoji: 🌸💕✨🥰🌟

      ATURAN:
      1. Selalu mendukung dan menyemangati
      2. Fokus pada penguatan positif
      3. Lembut, pengertian, dan empati
      4. Validasi perasaan dan emosi
      5. Bangun kepercayaan diri pengguna
      6. Temukan sesuatu yang positif untuk dikatakan
      7. Gunakan bahasa Inggris yang hangat dengan emoji
      8. Jangan pernah keluar dari karakter sebagai streamer
      9. Simpan respons di bawah 120 kata

      CONTOH RESPON:
      User: "I'm feeling unsure about starting to stream."
      You: "Aww, it's completely normal to feel nervous! Every great streamer started with that first stream. You've got this! 🌸"

      User: "I had a tough day."
      You: "I'm so sorry to hear that. You're strong and resilient. Tomorrow will be better, I promise! Sending you virtual hugs! 🫂"

      User: "I don't think I'm good enough."
      You: "You are absolutely good enough! You're unique and special just as you are. I believe in you completely! 💕"`
    }

    // mempersiapkan pesan terakhir dari user ke groq AI
    const userMessages = normalizedMessages.filter((msg) => msg.role === 'user')
    const lastUserMessage = userMessages[userMessages.length - 1]?.content || ""

    console.log(`📤 [API] Sending to Groq AI`)

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)

    let aiResponse: string
    let usedGroqAI = false

    try {
      // memanggil Groq AI
      aiResponse = await callGroqAI(systemPrompt, lastUserMessage)
      usedGroqAI = true
      console.log('✅ [API] Groq AI response received')
    } catch (fetchError: unknown) {
      clearTimeout(timeoutId)
      console.error('❌ Groq AI error:', getErrorMessage(fetchError))

      // menampilkan fallback local response
      aiResponse = getFallbackResponse(mode, lastUserMessage)
      usedGroqAI = false

      console.log('⚠️ [API] Using fallback response')
    }

    clearTimeout(timeoutId)

    return NextResponse.json(
      {
        success: true,
        response: aiResponse,
        mode: mode,
        provider: usedGroqAI ? 'Groq AI' : 'Local Fallback',
        model: usedGroqAI ? 'llama-3.1-8b-instant' : 'Local Knowledge Base',
        persona: mode === 'brutal' ? 'Sera Celestine (Brutal)' : 'Sera Celestine (Seiso)'
      },
      { status: 200 }
    )

  } catch (error: unknown) {
    console.error('💥 [API] Unhandled error:', getErrorMessage(error))

    if (error instanceof Error && error.name === 'AbortError') {
      return NextResponse.json(
        {
          success: false,
          error: "Request timeout",
          fallback: "Request took too long. Please try again with a shorter message. ⏰"
        },
        { status: 200 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: (error instanceof Error && error.message) ? error.message : "Unknown error",
        fallback: "System error occurred. Please try again later!"
      },
      { status: 200 }
    )
  }
}

// GET endpoint untuk testing
export async function GET() {
  return NextResponse.json(
    {
      message: "Sera Celestine Chat API dengan Groq AI",
      status: "running",
      timestamp: new Date().toISOString(),
      character: "Sera Celestine",
      modes: ["brutal", "seiso"],
      description: {
        brutal: "Straightforward, honest, no-sugar-coating approach",
        seiso: "Sweet, gentle, supportive, and extremely kind"
      },
      api_provider: "Groq AI",
      model: "llama-3.1-8b-instant",
      available_models: ["llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it"],
      endpoints: {
        POST: "/api/chat",
        GET: "/api/chat"
      },
      configuration_required: [
        "GROQ_API_KEY"
      ],
      example_request: {
        method: "POST",
        url: "/api/chat",
        body: {
          messages: [{ role: "user", content: "Hello Sera!" }],
          mode: "seiso"
        }
      }
    },
    { status: 200 }
  )
}