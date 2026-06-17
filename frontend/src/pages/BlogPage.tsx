import { useTranslation } from 'react-i18next'

const posts = [
  {
    id: 1,
    title: 'Запуск новой платформы Mars Space 3D!',
    excerpt: 'Мы рады представить обновлённую версию с 3D-графикой, AI-помощником и новыми курсами.',
    date: '17 июня 2026',
    author: 'Mars Team',
    tag: 'Новости',
    color: 'from-[#fc6736] to-[#a855f7]',
  },
  {
    id: 2,
    title: 'Как учить Python эффективно?',
    excerpt: 'Советы от топ-студентов Mars Space: планирование, практика, проекты и Marsiana AI.',
    date: '15 июня 2026',
    author: 'Алишер',
    tag: 'Советы',
    color: 'from-[#00d4ff] to-[#0099cc]',
  },
  {
    id: 3,
    title: 'Турнир по алгоритмам: результаты',
    excerpt: 'Поздравляем победителей! Тимур занял первое место с блестящим решением задачи о графах.',
    date: '10 июня 2026',
    author: 'Mars Team',
    tag: 'События',
    color: 'from-[#a855f7] to-[#7c3aed]',
  },
  {
    id: 4,
    title: 'Новые уровни и достижения',
    excerpt: 'Обновлена система геймификации: больше значков, новые уровни и эксклюзивные награды.',
    date: '5 июня 2026',
    author: 'Mars Team',
    tag: 'Обновления',
    color: 'from-[#00cc81] to-[#009966]',
  },
]

export default function BlogPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{t('blog.title')}</h1>
        <span className="text-sm text-[#8888aa]">{posts.length} постов</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="glass-card rounded-xl overflow-hidden card-hover cursor-pointer group">
            <div className={`h-2 bg-gradient-to-r ${post.color}`} />
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-0.5 text-xs rounded-full bg-gradient-to-r ${post.color} text-white`}>
                  {post.tag}
                </span>
                <span className="text-xs text-[#8888aa]">{post.date}</span>
              </div>

              <h3 className="text-lg font-semibold text-white group-hover:text-gradient transition-all">
                {post.title}
              </h3>
              <p className="text-sm text-[#8888aa] mt-2 line-clamp-2">{post.excerpt}</p>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#2a2a4a]">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center text-[10px] text-white font-bold">
                  {post.author[0]}
                </div>
                <span className="text-xs text-[#8888aa]">{post.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
