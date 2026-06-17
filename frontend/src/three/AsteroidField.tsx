import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function AsteroidField() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 200)
    camera.position.z = 40

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Asteroid belt
    const astCount = 400
    const group = new THREE.Group()
    const positions = new Float32Array(astCount * 3)
    const sizes = new Float32Array(astCount)

    for (let i = 0; i < astCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 15 + Math.random() * 20
      const height = (Math.random() - 0.5) * 8
      
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = height
      positions[i * 3 + 2] = Math.sin(angle) * radius
      sizes[i] = 0.3 + Math.random() * 0.8
    }

    // Some larger individual asteroid rocks
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 15 + Math.random() * 20
      const height = (Math.random() - 0.5) * 6

      const rockGeo = new THREE.DodecahedronGeometry(0.5 + Math.random() * 0.8)
      const rockMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.05 + Math.random() * 0.1, 0.1, 0.2 + Math.random() * 0.3),
        roughness: 0.8,
        metalness: 0.2,
        flatShading: true,
      })
      const rock = new THREE.Mesh(rockGeo, rockMat)
      rock.position.set(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      )
      rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      rock.userData = { 
        rotSpeed: { x: (Math.random() - 0.5) * 0.02, y: (Math.random() - 0.5) * 0.02 },
        orbitSpeed: 0.0005 + Math.random() * 0.001,
        angle: angle,
        radius: radius,
        height: height,
      }
      group.add(rock)
    }

    // Point cloud for distant asteroids
    const ptGeo = new THREE.BufferGeometry()
    ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    ptGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    
    const ptMat = new THREE.PointsMaterial({
      size: 0.3,
      color: 0x888888,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const ptCloud = new THREE.Points(ptGeo, ptMat)
    group.add(ptCloud)

    scene.add(group)

    // Ambient + directional light for rocks
    const ambientLight = new THREE.AmbientLight(0x222244)
    scene.add(ambientLight)
    const directionalLight = new THREE.DirectionalLight(0xff6633, 1)
    directionalLight.position.set(10, 10, 5)
    scene.add(directionalLight)

    const animate = () => {
      group.rotation.y += 0.0005

      // Rotate individual rocks
      group.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.userData.rotSpeed) {
          child.rotation.x += child.userData.rotSpeed.x
          child.rotation.y += child.userData.rotSpeed.y
        }
      })

      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animate as any)
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
