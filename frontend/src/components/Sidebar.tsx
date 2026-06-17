import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../store/authStore'

const navItems = [
  { path: '/main-page', labelKey: 'nav.home', icon: '🏠' },
  { path: '/my-courses', labelKey: 'nav.courses', icon: '📚' },
  { path: '/rating', labelKey: 'nav.rating', icon: '🏆' },
  { path: '/shop-page', labelKey: 'nav.shop', icon: '🛒' },
  { path: '/blog-page', labelKey: 'nav.blog', icon: '📝' },
]

export default function Sidebar() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)
  const student = user?.student

  return (
    <aside className="relative z-20 flex flex-col w-64 h-full bg-[#0a0a1a]/80 backdrop-blur-xl border-r border-[#2a2a4a]">
      <div className="flex items-center gap-3 px-6 py-6 border-b border-[#2a2a4a]">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(252,103,54,0.3)]">
          M
        </div>
        <span className="text-xl font-bold text-white">MARS SPACE</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#fc6736]/10 text-[#fc6736] shadow-[0_0_15px_rgba(252,103,54,0.15)]'
                  : 'text-[#8888aa] hover:text-white hover:bg-white/5'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-[#2a2a4a]">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center text-white text-xs font-bold">
            {student?.first_name?.[0] || 'S'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {student ? `${student.first_name} ${student.last_name}` : 'Студент'}
            </p>
            <p className="text-xs text-[#8888aa]">{t('home.level')} {student?.level || 1}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
