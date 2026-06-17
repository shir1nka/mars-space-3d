import { useTranslation } from 'react-i18next'

const courses = [
  {
    title: 'Python для начинающих',
    description: 'Основы программирования на Python: переменные, циклы, функции',
    progress: 65,
    lessons: 24,
    completed: 16,
    color: 'from-[#fc6736] to-[#ff8c5a]',
    icon: '🐍',
  },
  {
    title: 'Веб-разработка',
    description: 'HTML, CSS, JavaScript, React — создай свой первый сайт',
    progress: 30,
    lessons: 36,
    completed: 11,
    color: 'from-[#00d4ff] to-[#0099cc]',
    icon: '🌐',
  },
  {
    title: 'Алгоритмы и структуры данных',
    description: 'Научись решать сложные задачи эффективно',
    progress: 10,
    lessons: 48,
    completed: 5,
    color: 'from-[#a855f7] to-[#7c3aed]',
    icon: '🧠',
  },
  {
    title: 'Базы данных',
    description: 'SQL, PostgreSQL, проектирование БД',
    progress: 0,
    lessons: 20,
    completed: 0,
    color: 'from-[#00cc81] to-[#009966]',
    icon: '🗄️',
  },
]

export default function MyCoursesPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{t('courses.title')}</h1>
        <span className="text-sm text-[#8888aa]">{courses.length} курса</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map((course) => (
          <div key={course.title} className="glass-card rounded-xl p-6 card-hover cursor-pointer group">
            <div className="flex items-start gap-4">
              <span className="text-3xl">{course.icon}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold group-hover:text-gradient transition-all">
                  {course.title}
                </h3>
                <p className="text-sm text-[#8888aa] mt-1 line-clamp-2">
                  {course.description}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[#8888aa]">{course.completed}/{course.lessons} уроков</span>
                <span className="text-white font-medium">{course.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#1a1a3e] overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${course.color} transition-all duration-1000`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <span className="px-3 py-1 text-xs rounded-full bg-[#1a1a3e] text-[#8888aa] border border-[#2a2a4a]">
                {course.progress > 0 ? 'В процессе' : 'Не начат'}
              </span>
              <span className="px-3 py-1 text-xs rounded-full bg-[#1a1a3e] text-[#8888aa] border border-[#2a2a4a]">
                {course.lessons} уроков
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
