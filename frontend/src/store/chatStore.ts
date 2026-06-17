import { create } from 'zustand'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: number
}

interface ChatState {
  isOpen: boolean
  messages: Message[]
  isTyping: boolean
  toggle: () => void
  open: () => void
  close: () => void
  addMessage: (text: string, isUser: boolean) => void
  setTyping: (typing: boolean) => void
  clearMessages: () => void
}

const initialMessage: Message = {
  id: 'welcome',
  text: 'Привет! Я Марсиана — твой космический помощник. Спрашивай о курсах, заданиях или просто поболтай со мной! 🚀',
  isUser: false,
  timestamp: Date.now(),
}

export const useChatStore = create<ChatState>((set) => ({
  isOpen: false,
  messages: [initialMessage],
  isTyping: false,
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  addMessage: (text, isUser) =>
    set((s) => ({
      messages: [
        ...s.messages,
        {
          id: crypto.randomUUID(),
          text,
          isUser,
          timestamp: Date.now(),
        },
      ],
    })),
  setTyping: (typing) => set({ isTyping: typing }),
  clearMessages: () => set({ messages: [initialMessage] }),
}))
