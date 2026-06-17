import { useTranslation } from 'react-i18next'

export default function LangSwitcher() {
  const { i18n } = useTranslation()

  const toggleLang = () => {
    const newLang = i18n.language === 'ru' ? 'uz' : 'ru'
    i18n.changeLanguage(newLang)
    localStorage.setItem('lang', newLang)
  }

  return (
    <button
      onClick={toggleLang}
      className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#8888aa] hover:text-white border border-[#2a2a4a] hover:border-[#fc6736] transition-all"
    >
      {i18n.language === 'ru' ? 'UZ' : 'RU'}
    </button>
  )
}
