import { Link } from 'react-router-dom'
import ProceduralMars from '../three/ProceduralMars'
import AsteroidField from '../three/AsteroidField'

export default function LandingPage() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AsteroidField />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Logo badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-[#2a2a4a] text-xs text-[#8888aa] animate-fade-in-up">
          🚀 Образовательная платформа нового поколения
        </div>

        {/* Title */}
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-2 text-center animate-fade-in-up">
          MARS{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fc6736] to-[#a855f7]">
            SPACE
          </span>
        </h1>
        
        <p className="text-lg text-[#8888aa] text-center max-w-md mb-8 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          Погрузись в мир знаний с 3D-графикой, AI-помощником и космическими приключениями
        </p>

        {/* 3D Mars */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <ProceduralMars size={320} />
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 animate-fade-in-up" style={{ animationDelay: '450ms' }}>
          <Link
            to="/login"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white font-medium hover:shadow-[0_0_40px_rgba(252,103,54,0.5)] transition-all duration-300 hover:scale-105"
          >
            Войти
          </Link>
          <Link
            to="/signup"
            className="px-8 py-3 rounded-xl border border-[#2a2a4a] text-white font-medium hover:border-[#fc6736] hover:shadow-[0_0_30px_rgba(252,103,54,0.2)] transition-all duration-300 hover:scale-105"
          >
            Регистрация
          </Link>
        </div>

        {/* Features */}
        <div className="flex gap-6 mt-12 text-center animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <div className="flex flex-col items-center">
            <span className="text-2xl mb-1">🎮</span>
            <span className="text-xs text-[#8888aa]">Геймификация</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl mb-1">🤖</span>
            <span className="text-xs text-[#8888aa]">AI Помощник</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl mb-1">🌍</span>
            <span className="text-xs text-[#8888aa]">3D Графика</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl mb-1">🏆</span>
            <span className="text-xs text-[#8888aa]">Рейтинги</span>
          </div>
        </div>
      </div>
    </div>
  )
}
