import { Outlet } from 'react-router-dom'
import SpaceBackground from '../three/SpaceBackground'

export default function AuthLayout() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <SpaceBackground />
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  )
}
