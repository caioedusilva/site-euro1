'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { X, Send, MessageCircle, Minimize2 } from 'lucide-react'
import Link from 'next/link'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  links?: Array<{ text: string; url: string }>  // Add links support
}

function extractLinks(text: string): { text: string; links: Array<{ text: string; url: string }> } {
  const linkPattern = /https?:\/\/[^\s]+/g
  const links: Array<{ text: string; url: string }> = []
  let processedText = text

  // Extract WhatsApp and other URLs
  text.match(linkPattern)?.forEach(url => {
    if (url.includes('wa.me') || url.includes('whatsapp')) {
      const displayText = url.includes('wa.me') ? '📞 WhatsApp' : 'WhatsApp'
      links.push({ text: displayText, url })
    } else if (url.includes('workouts') || url.includes('treinos')) {
      links.push({ text: '💪 Ver Treinos', url })
    } else if (url.includes('diets') || url.includes('dietas')) {
      links.push({ text: '🥗 Ver Dietas', url })
    }
  })

  return { text: processedText, links }
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Olá! 👋 Sou o assistente de IA da EUROTREINO. Como posso ajudar você?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 12000)

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input.trim(),
          conversationHistory: messages.slice(-3),
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()
      const text = data?.text || 'Desculpe, recebi uma resposta vazia. Tente novamente.'

      if (!text || typeof text !== 'string') {
        throw new Error('Invalid response format')
      }

      const { text: cleanText, links } = extractLinks(text)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: cleanText,
        timestamp: new Date(),
        links: links.length > 0 ? links : undefined,
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('[v0] Chat Error:', error)
      
      let errorMessage = 'Desculpe, tive um problema. Tente novamente.'
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          errorMessage = 'Conexão lenta. Tente novamente.'
        }
      }

      const links = [
        { text: '📞 WhatsApp', url: 'https://wa.me/5514997823040' },
        { text: '💪 Ver Treinos', url: '/workouts' },
      ]
      
      const errorResponseMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: errorMessage,
        timestamp: new Date(),
        links,
      }
      setMessages(prev => [...prev, errorResponseMessage])
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground rounded-full p-4 shadow-lg hover:bg-primary/90 transition-all z-40"
        aria-label="Abrir chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    )
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 max-h-96 border-primary/20 shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center rounded-t-lg">
        <div>
          <h3 className="font-bold">EUROTREINO AI</h3>
          <p className="text-xs opacity-90">Assistente Fitness</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-primary/80 p-1 rounded"
          >
            <Minimize2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-primary/80 p-1 rounded"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/20">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex flex-col gap-2 max-w-xs">
                  <div
                    className={`px-3 py-2 rounded-lg text-sm ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : 'bg-background text-foreground border border-primary/20 rounded-bl-none'
                    }`}
                  >
                    {message.content}
                  </div>
                  
                  {message.links && message.links.length > 0 && (
                    <div className="flex flex-col gap-2">
                      {message.links.map((link, idx) => (
                        <Link key={idx} href={link.url}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            {link.text}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-background text-foreground px-3 py-2 rounded-lg border border-primary/20 rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-100"></div>
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-primary/20 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !loading) {
                  handleSendMessage()
                }
              }}
              placeholder="Digite sua pergunta..."
              disabled={loading}
              className="border-primary/30"
            />
            <Button
              onClick={handleSendMessage}
              disabled={loading || !input.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90 p-2"
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </Card>
  )
}
