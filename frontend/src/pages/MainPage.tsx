import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../store/authStore'

const mockStats = [
  { label: 'Всего уроков', value: '128', icon: '📖' },
  { label: 'Выполнено', value: '47', icon: '✅' },
  { label: 'Достижений', value: '12', icon: '🏅' },
  { label: 'Время в космосе', value: '42ч', icon: '⏱' },
]

const mockCourses = [
  { title: 'Python для начинающих', progress: 65, color: 'from-[#fc6736] to-[#ff8c5a]' },
  { title: 'Веб-разработка', progress: 30, color: 'from-[#00d4ff] to-[#0099cc]' },
  { title: 'Алгоритмы и структуры', progress: 10, color: 'from-[#a855f7] to-[#7c3aed]' },
]

export default function MainPage() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)
  const student = user?.student

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Welcome */}
      <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#fc6736]/10 to-[#a855f7]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <h1 className="text-3xl font-bold text-white">
          Привет, {student?.first_name || 'космонавт'}! 🚀
        </h1>
        <p className="text-[#8888aa] mt-1">Готов к новым знаниям?</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mockStats.map((stat, i) => (
          <div
            key={stat.label}
            className="glass-card rounded-xl p-5 card-hover"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
            <p className="text-sm text-[#8888aa]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-5 card-hover">
          <p className="text-sm text-[#8888aa]">{t('home.currentCourse')}</p>
          <p className="text-lg font-semibold text-white mt-1">
            {mockCourses[0].title}
          </p>
          <div className="mt-3 h-2 rounded-full bg-[#1a1a3e] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#fc6736] to-[#a855f7] transition-all duration-1000"
              style={{ width: '65%' }}
            />
          </div>
          <p className="text-xs text-[#8888aa] mt-1">65% завершено</p>
        </div>

        <div className="glass-card rounded-xl p-5 card-hover">
          <p className="text-sm text-[#8888aa]">{t('home.streak')}</p>
          <p className="text-lg font-semibold text-white mt-1">🔥 5 {t('home.days')}</p>
          <div className="flex gap-1 mt-3">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs ${
                  i < 5
                    ? 'bg-[#fc6736]/20 text-[#fc6736] border border-[#fc6736]/30'
                    : 'bg-[#1a1a3e] text-[#8888aa] border border-[#2a2a4a]'
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 card-hover">
          <p className="text-sm text-[#8888aa]">{t('home.level')}</p>
          <p className="text-lg font-semibold text-white mt-1">
            {student?.level || 1} — «Новичок»
          </p>
          <div className="mt-3 h-2 rounded-full bg-[#1a1a3e] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#a855f7] transition-all duration-1000"
              style={{ width: '30%' }}
            />
          </div>
          <p className="text-xs text-[#8888aa] mt-1">300 XP до след. уровня</p>
        </div>
      </div>

      {/* Active courses */}
      <h2 className="text-xl font-bold text-white mt-8">Мои курсы</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockCourses.map((course) => (
          <div key={course.title} className="glass-card rounded-xl p-5 card-hover cursor-pointer">
            <h3 className="text-white font-semibold">{course.title}</h3>
            <div className="mt-3 h-2 rounded-full bg-[#1a1a3e] overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${course.color} transition-all duration-1000`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <p className="text-xs text-[#8888aa] mt-1">{course.progress}% завершено</p>
          </div>
        ))}
      </div>
    </div>
  )
}
