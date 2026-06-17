import { useTranslation } from 'react-i18next'
import { useState } from 'react'

const items = [
  {
    id: 1,
    name: 'Космический скафандр',
    description: 'Эксклюзивный скин для твоего аватара',
    price: 500,
    icon: '🧑‍🚀',
    color: 'from-[#00d4ff] to-[#0099cc]',
    category: 'Скины',
  },
  {
    id: 2,
    name: 'Неоновый нимб',
    description: 'Сияющий ореол вокруг профиля',
    price: 300,
    icon: '💫',
    color: 'from-[#a855f7] to-[#7c3aed]',
    category: 'Аксессуары',
  },
  {
    id: 3,
    name: 'Ускорение опыта',
    description: '2x XP на 24 часа',
    price: 200,
    icon: '⚡',
    color: 'from-[#fc6736] to-[#ff8c5a]',
    category: 'Бусты',
  },
  {
    id: 4,
    name: 'Тёмная материя',
    description: 'Тёмная тема для профиля',
    price: 150,
    icon: '🪐',
    color: 'from-[#6b21a8] to-[#4c1d95]',
    category: 'Темы',
  },
  {
    id: 5,
    name: 'Золотая монета',
    description: 'Множитель монет на 1 час',
    price: 100,
    icon: '🪙',
    color: 'from-yellow-500 to-yellow-600',
    category: 'Бусты',
  },
  {
    id: 6,
    name: 'Кристалл знаний',
    description: 'Открывает скрытый урок',
    price: 400,
    icon: '💎',
    color: 'from-[#00cc81] to-[#009966]',
    category: 'Особое',
  },
]

export default function ShopPage() {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('Все')

  const categories = ['Все', ...new Set(items.map((i) => i.category))]
  const filtered = selectedCategory === 'Все' ? items : items.filter((i) => i.category === selectedCategory)

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{t('shop.title')}</h1>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#fc6736]/10 border border-[#fc6736]/20">
          <span className="text-yellow-400">🪙</span>
          <span className="text-white font-semibold">1 250</span>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white'
                : 'bg-[#1a1a3e] text-[#8888aa] border border-[#2a2a4a] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Shop grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="glass-card rounded-xl p-5 card-hover cursor-pointer group">
            <div className="flex items-start justify-between">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <span className="px-2 py-0.5 text-xs rounded-full bg-[#1a1a3e] text-[#8888aa] border border-[#2a2a4a]">
                {item.category}
              </span>
            </div>

            <h3 className="text-white font-semibold mt-4">{item.name}</h3>
            <p className="text-sm text-[#8888aa] mt-1 line-clamp-2">{item.description}</p>

            <button className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-[0_0_20px_rgba(252,103,54,0.3)]">
              🪙 {item.price} — Купить
            </button>

            <div className="group-hover:hidden flex items-center gap-1 mt-4">
              <span className="text-yellow-400">🪙</span>
              <span className="text-white font-semibold text-sm">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
