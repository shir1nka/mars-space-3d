import { Routes, Route, Navigate } from 'react-router-dom'
import './i18n'
import AuthLayout from './layouts/AuthLayout'
import DesktopLayout from './layouts/DesktopLayout'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import LandingPage from './pages/LandingPage'
import MainPage from './pages/MainPage'
import MyCoursesPage from './pages/MyCoursesPage'
import RatingPage from './pages/RatingPage'
import ShopPage from './pages/ShopPage'
import BlogPage from './pages/BlogPage'
import NotFoundPage from './pages/NotFoundPage'
import { useAuthStore } from './store/authStore'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuth = useAuthStore((s) => s.isAuthenticated)
  if (!isAuth) return <Navigate to="/login" replace />
  return <>{children}</>
}

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/landing" element={<LandingPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DesktopLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/main-page" element={<MainPage />} />
        <Route path="/my-courses" element={<MyCoursesPage />} />
        <Route path="/rating" element={<RatingPage />} />
        <Route path="/shop-page" element={<ShopPage />} />
        <Route path="/blog-page" element={<BlogPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/landing" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
