import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  size?: number
  className?: string
}

export default function ProceduralMars({ size = 300, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 5.5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(size, size)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Procedural Mars sphere
    const marsGeo = new THREE.SphereGeometry(2, 96, 96)
    const marsMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0xd4692a) },
        uColor2: { value: new THREE.Color(0x8b3a1a) },
        uColor3: { value: new THREE.Color(0xe8924a) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float sum = 0.0;
          float amp = 0.5;
          float freq = 4.0;
          for(int i = 0; i < 5; i++) {
            sum += amp * noise(p * freq);
            amp *= 0.5;
            freq *= 2.0;
          }
          return sum;
        }

        void main() {
          vec2 uv = vUv;
          float n = fbm(uv * 8.0 + uTime * 0.02);
          float n2 = fbm(uv * 16.0 - uTime * 0.03);
          
          // Craters
          float crater = 0.0;
          for(int i = 0; i < 20; i++) {
            vec2 pos = vec2(
              hash(vec2(float(i), 0.0)),
              hash(vec2(float(i), 1.0))
            );
            float d = length(uv - pos);
            float c = smoothstep(0.15, 0.0, d) * 0.3;
            crater += c;
          }

          vec3 color = mix(uColor1, uColor2, n * 0.6 + 0.2);
          color = mix(color, uColor3, n2 * 0.3);
          color -= crater * 0.3;

          // Lighting
          vec3 lightDir = normalize(vec3(1.0, 0.5, 0.8));
          float diff = max(0.0, dot(vNormal, lightDir));
          float ambient = 0.3;
          float light = ambient + diff * 0.7;

          // Polar caps
          float polar = smoothstep(0.8, 0.5, abs(uv.y - 0.5) * 2.0);
          color = mix(color, vec3(0.9, 0.85, 0.8), polar * 0.3);

          color *= light;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })

    const mars = new THREE.Mesh(marsGeo, marsMat)
    scene.add(mars)

    // Atmosphere glow
    const glowGeo = new THREE.SphereGeometry(2.2, 48, 48)
    const glowMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vec3 viewDir = normalize(-vPosition);
          float rim = 1.0 - max(0.0, dot(viewDir, vNormal));
          rim = pow(rim, 3.0);
          vec3 glowColor = vec3(0.3, 0.6, 1.0);
          float pulse = sin(uTime * 0.5) * 0.1 + 0.9;
          gl_FragColor = vec4(glowColor, rim * 0.5 * pulse);
        }
      `,
      transparent: true,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const atmosphere = new THREE.Mesh(glowGeo, glowMat)
    scene.add(atmosphere)

    // Star particles around Mars (small dots)
    const starCount = 200
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 3.5 + Math.random() * 4
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPos[i * 3 + 1] = r * Math.cos(phi)
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }

    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      size: 0.03,
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    })
    const starField = new THREE.Points(starGeo, starMat)
    scene.add(starField)

    // Mouse interaction
    let mouseY = 0
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      mars.rotation.y += 0.003
      atmosphere.rotation.y += 0.003
      starField.rotation.y += 0.0005

      mars.rotation.x += (mouseY * 0.1 - mars.rotation.x) * 0.02
      atmosphere.rotation.x += (mouseY * 0.1 - atmosphere.rotation.x) * 0.02

      ;(marsMat.uniforms.uTime as any).value += 0.01
      ;(glowMat.uniforms.uTime as any).value += 0.01
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      renderer.dispose()
      marsGeo.dispose()
      marsMat.dispose()
      glowGeo.dispose()
      glowMat.dispose()
      starGeo.dispose()
      starMat.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [size])

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: size, height: size }}
    />
  )
}
