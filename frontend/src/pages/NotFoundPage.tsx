import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold text-white mb-4">404</h1>
      <p className="text-[#8888aa] mb-6">Страница не найдена</p>
      <Link
        to="/"
        className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white font-medium"
      >
        На главную
      </Link>
    </div>
  )
}
