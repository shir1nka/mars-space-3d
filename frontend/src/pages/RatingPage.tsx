import { useTranslation } from 'react-i18next'

const topStudents = [
  { rank: 1, name: 'Алишер', xp: 15420, level: 12, avatar: '🚀' },
  { rank: 2, name: 'Зарина', xp: 12350, level: 10, avatar: '🌟' },
  { rank: 3, name: 'Тимур', xp: 10890, level: 9, avatar: '⚡' },
]

const leaderboard = [
  { rank: 4, name: 'Малика', xp: 9200, level: 8 },
  { rank: 5, name: 'Дамир', xp: 8700, level: 7 },
  { rank: 6, name: 'Камила', xp: 8100, level: 7 },
  { rank: 7, name: 'Рустам', xp: 7600, level: 6 },
  { rank: 8, name: 'Лейла', xp: 7200, level: 6 },
  { rank: 9, name: 'Бекзод', xp: 6800, level: 5 },
  { rank: 10, name: 'Анна', xp: 6400, level: 5 },
]

const getRankColor = (rank: number) => {
  if (rank === 1) return 'text-yellow-400'
  if (rank === 2) return 'text-gray-300'
  if (rank === 3) return 'text-amber-600'
  return 'text-[#8888aa]'
}

const getRankBg = (rank: number) => {
  if (rank === 1) return 'bg-yellow-400/10 border-yellow-400/30'
  if (rank === 2) return 'bg-gray-300/10 border-gray-300/30'
  if (rank === 3) return 'bg-amber-600/10 border-amber-600/30'
  return 'bg-[#1a1a3e] border-[#2a2a4a]'
}

const getHeight = (xp: number) => {
  const max = Math.max(...topStudents.map((s) => s.xp))
  return (xp / max) * 100
}

export default function RatingPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{t('rating.title')}</h1>
        <span className="text-sm text-[#8888aa]">Обновлён сегодня</span>
      </div>

      {/* Podium */}
      <div className="glass-card rounded-2xl p-8">
        <div className="flex items-end justify-center gap-4 h-48">
          {topStudents.map((_, i) => {
            const order = [1, 0, 2] // 2nd, 1st, 3rd
            const idx = order[i]
            const s = topStudents[idx]
            const height = getHeight(s.xp)
            const heights = [height * 0.85, height, height * 0.7]

            return (
              <div key={s.rank} className="flex flex-col items-center gap-2">
                <span className="text-3xl animate-float" style={{ animationDelay: `${idx * 200}ms` }}>
                  {s.avatar}
                </span>
                <p className="text-sm font-semibold text-white">{s.name}</p>
                <p className="text-xs text-[#8888aa]">{s.xp.toLocaleString()} XP</p>
                <div
                  className={`w-20 rounded-t-xl bg-gradient-to-t from-[#fc6736]/30 to-transparent border border-[#2a2a4a] transition-all duration-1000`}
                  style={{
                    height: `${heights[idx]}%`,
                    animationDelay: `${idx * 200}ms`,
                  }}
                >
                  <div className="text-center mt-2">
                    <span className={`text-lg font-bold ${getRankColor(s.rank)}`}>
                      #{s.rank}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#2a2a4a]">
          <h2 className="text-white font-semibold">Топ студентов</h2>
        </div>
        <div className="divide-y divide-[#2a2a4a]">
          {leaderboard.map((student) => (
            <div
              key={student.rank}
              className={`flex items-center gap-4 px-6 py-3.5 ${getRankBg(student.rank)} transition-colors hover:bg-white/5`}
            >
              <span className={`w-8 text-center font-bold ${getRankColor(student.rank)}`}>
                {student.rank}
              </span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center text-white text-sm font-bold">
                {student.name[0]}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{student.name}</p>
                <p className="text-xs text-[#8888aa]">Уровень {student.level}</p>
              </div>
              <span className="text-sm font-semibold text-white">{student.xp.toLocaleString()} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
