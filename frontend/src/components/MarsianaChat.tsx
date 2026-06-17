import { useState, useRef, useEffect } from 'react'
import { useChatStore } from '../store/chatStore'
import apiClient from '../api/client'

export default function MarsianaChat() {
  const { isOpen, close, messages, addMessage, isTyping, setTyping } = useChatStore()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userText = input.trim()
    setInput('')
    addMessage(userText, true)
    setTyping(true)

    try {
      const { data } = await apiClient.post('/student/gpt/request', {
        message: userText,
      })
      const responseId = data.id

      // Poll for response
      const poll = async () => {
        try {
          const { data: resp } = await apiClient.get(`/student/gpt/response/${responseId}`)
          if (resp.response) {
            addMessage(resp.response, false)
            setTyping(false)
          } else {
            setTimeout(poll, 1000)
          }
        } catch {
          addMessage('Извини, произошла ошибка. Попробуй ещё раз.', false)
          setTyping(false)
        }
      }
      poll()
    } catch {
      // Offline fallback
      setTimeout(() => {
        const responses = [
          'Интересный вопрос! К сожалению, сейчас я работаю в офлайн-режиме. Попробуй позже! 🌟',
          'Отличная мысль! Я бы с удовольствием ответила, но мне нужно подключение к космосу. 🛸',
          'Хм, дай подумать... На самом деле, я сейчас не в сети, но скоро вернусь! 🚀',
        ]
        addMessage(responses[Math.floor(Math.random() * responses.length)], false)
        setTyping(false)
      }, 1500)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] rounded-2xl bg-[#0a0a1a]/95 backdrop-blur-xl border border-[#2a2a4a] shadow-[0_0_60px_rgba(252,103,54,0.15)] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a4a] bg-gradient-to-r from-[#fc6736]/10 to-[#a855f7]/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center text-lg">
            🤖
          </div>
          <div>
            <p className="text-sm font-medium text-white">Марсиана</p>
            <p className="text-xs text-[#00cc81]">● в сети</p>
          </div>
        </div>
        <button
          onClick={close}
          className="text-[#8888aa] hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.isUser
                  ? 'bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white rounded-br-md'
                  : 'bg-[#1a1a3e] text-[#f0f0ff] rounded-bl-md border border-[#2a2a4a]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-[#1a1a3e] border border-[#2a2a4a]">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#fc6736] animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-[#fc6736] animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-[#fc6736] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-[#2a2a4a]">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Напиши Марсиане..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#1a1a3e] border border-[#2a2a4a] text-white placeholder-[#8888aa] outline-none focus:border-[#fc6736] focus:shadow-[0_0_10px_rgba(252,103,54,0.2)] transition-all text-sm"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white font-medium disabled:opacity-50 hover:shadow-[0_0_15px_rgba(252,103,54,0.3)] transition-all"
          >
            →
          </button>
        </div>
      </form>
    </div>
  )
}
