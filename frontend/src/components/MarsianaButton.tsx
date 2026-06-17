import { useChatStore } from '../store/chatStore'

export default function MarsianaButton() {
  const toggle = useChatStore((s) => s.toggle)
  const isOpen = useChatStore((s) => s.isOpen)

  if (isOpen) return null

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center shadow-[0_0_30px_rgba(252,103,54,0.4)] hover:shadow-[0_0_50px_rgba(252,103,54,0.6)] transition-all duration-300 animate-pulse-slow group"
    >
      <span className="text-2xl group-hover:scale-110 transition-transform">🤖</span>
    </button>
  )
}
