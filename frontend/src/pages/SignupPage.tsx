import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import apiClient from '../api/client'

export default function SignupPage() {
  const [form, setForm] = useState({ phone: '', password: '', first_name: '', last_name: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await apiClient.post('/auth/signup', form)
      login(data.access_token)
      localStorage.setItem('refresh_token', data.refresh_token)
      navigate('/main-page')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  return (
    <div className="w-full max-w-md p-8 rounded-2xl bg-[#12122a]/80 backdrop-blur-xl border border-[#2a2a4a] shadow-[0_0_50px_rgba(252,103,54,0.1)]">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#fc6736] to-[#a855f7] flex items-center justify-center text-white text-2xl font-bold shadow-[0_0_30px_rgba(252,103,54,0.3)]">
          M
        </div>
        <h1 className="text-2xl font-bold text-white">Регистрация</h1>
        <p className="text-[#8888aa] text-sm mt-1">Присоединяйтесь к Mars Space</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="px-4 py-2 text-sm text-red-400 rounded-lg bg-red-400/10 border border-red-400/20">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-[#8888aa] mb-1">Имя</label>
            <input
              value={form.first_name}
              onChange={updateField('first_name')}
              className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a3e] border border-[#2a2a4a] text-white placeholder-[#8888aa] outline-none focus:border-[#fc6736] transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-[#8888aa] mb-1">Фамилия</label>
            <input
              value={form.last_name}
              onChange={updateField('last_name')}
              className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a3e] border border-[#2a2a4a] text-white placeholder-[#8888aa] outline-none focus:border-[#fc6736] transition-all"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-[#8888aa] mb-1">Телефон</label>
          <input
            type="tel"
            value={form.phone}
            onChange={updateField('phone')}
            placeholder="+998 00 000 00 00"
            className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a3e] border border-[#2a2a4a] text-white placeholder-[#8888aa] outline-none focus:border-[#fc6736] transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-[#8888aa] mb-1">Пароль</label>
          <input
            type="password"
            value={form.password}
            onChange={updateField('password')}
            placeholder="••••••••"
            className="w-full px-4 py-2.5 rounded-lg bg-[#1a1a3e] border border-[#2a2a4a] text-white placeholder-[#8888aa] outline-none focus:border-[#fc6736] transition-all"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#fc6736] to-[#a855f7] text-white font-medium hover:shadow-[0_0_25px_rgba(252,103,54,0.4)] transition-all duration-300 disabled:opacity-50"
        >
          {loading ? 'Загрузка...' : 'Создать аккаунт'}
        </button>
      </form>

      <p className="text-center text-sm text-[#8888aa] mt-6">
        Уже есть аккаунт?{' '}
        <Link to="/login" className="text-[#fc6736] hover:underline">
          Войти
        </Link>
      </p>
    </div>
  )
}
