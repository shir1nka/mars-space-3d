import LangSwitcher from './LangSwitcher'
import { useAuthStore } from '../store/authStore'

export default function Header() {
  const user = useAuthStore((s) => s.user)

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-3 border-b border-[#2a2a4a] bg-[#0a0a1a]/60 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#fc6736]/10 border border-[#fc6736]/20">
          <span className="text-yellow-400">🪙</span>
          <span className="text-sm font-medium text-white">{user?.student?.coins ?? 0}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20">
          <span className="text-[#00d4ff]">✦</span>
          <span className="text-sm font-medium text-white">{user?.student?.xp ?? 0} XP</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <LangSwitcher />
        <button className="relative p-2 text-[#8888aa] hover:text-white transition-colors">
          <span className="text-lg">🔔</span>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#fc6736]" />
        </button>
        <button className="px-4 py-1.5 text-sm font-medium text-white rounded-full bg-gradient-to-r from-[#fc6736] to-[#a855f7] hover:shadow-[0_0_20px_rgba(252,103,54,0.3)] transition-all duration-300">
          Premium
        </button>
      </div>
    </header>
  )
}
