import { Outlet } from 'react-router-dom'
import SpaceBackground from '../three/SpaceBackground'
import AsteroidField from '../three/AsteroidField'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import MarsianaFloating from '../components/MarsianaFloating'

export default function DesktopLayout() {
  return (
    <div className="relative w-full h-full flex overflow-hidden">
      <SpaceBackground />
      <AsteroidField />
      <Sidebar />
      <div className="relative z-10 flex flex-col flex-1 h-full">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <MarsianaFloating />
    </div>
  )
}
