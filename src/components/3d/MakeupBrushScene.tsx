import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import * as THREE from 'three'

const cameraStops = [
  new THREE.Vector3(0.55, 0.16, 7.1),
  new THREE.Vector3(0.1, 0.06, 6.35),
  new THREE.Vector3(-0.45, -0.12, 5.85),
  new THREE.Vector3(0.25, 0.2, 6.7),
]

const sectionIds = ['home-hero', 'home-portfolio', 'home-edit', 'home-reels']

function createStudioEnvironment(): THREE.CanvasTexture {
  const image = document.createElement('canvas')
  image.width = 1024
  image.height = 512
  const context = image.getContext('2d')
  if (!context) throw new Error('Could not create the studio reflection map.')

  const backdrop = context.createLinearGradient(0, 0, 1024, 512)
  backdrop.addColorStop(0, '#241512')
  backdrop.addColorStop(0.18, '#e8b99f')
  backdrop.addColorStop(0.33, '#fff8f1')
  backdrop.addColorStop(0.49, '#563126')
  backdrop.addColorStop(0.67, '#f4d8c8')
  backdrop.addColorStop(0.83, '#9e573b')
  backdrop.addColorStop(1, '#211411')
  context.fillStyle = backdrop
  context.fillRect(0, 0, image.width, image.height)

  const softboxes = [
    { x: 70, y: 62, width: 76, height: 330 },
    { x: 276, y: 28, width: 40, height: 208 },
    { x: 478, y: 106, width: 150, height: 292 },
    { x: 826, y: 52, width: 62, height: 345 },
    { x: 950, y: 156, width: 32, height: 176 },
  ]

  for (const panel of softboxes) {
    const glow = context.createLinearGradient(panel.x, panel.y, panel.x + panel.width, panel.y + panel.height)
    glow.addColorStop(0, 'rgba(255,255,255,0.82)')
    glow.addColorStop(0.55, 'rgba(255,249,242,0.98)')
    glow.addColorStop(1, 'rgba(240,198,174,0.76)')
    context.fillStyle = glow
    context.fillRect(panel.x, panel.y, panel.width, panel.height)
  }

  const texture = new THREE.CanvasTexture(image)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.flipY = false
  return texture
}

function createBrush(fiberCount: number): THREE.Group {
  const brush = new THREE.Group()
  brush.scale.setScalar(0.84)

  const roseGold = new THREE.MeshPhysicalMaterial({
    color: '#b87345',
    metalness: 0.94,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.13,
    envMapIntensity: 1.7,
  })
  const champagneGold = new THREE.MeshPhysicalMaterial({
    color: '#dfb28f',
    metalness: 0.92,
    roughness: 0.2,
    clearcoat: 1,
    envMapIntensity: 1.5,
  })
  const handleGeometry = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0, -2.2),
      new THREE.Vector2(0.048, -2.17),
      new THREE.Vector2(0.072, -2.04),
      new THREE.Vector2(0.065, -1.72),
      new THREE.Vector2(0.075, -1.38),
      new THREE.Vector2(0.09, -0.92),
      new THREE.Vector2(0.115, -0.25),
      new THREE.Vector2(0.15, 0.49),
      new THREE.Vector2(0.145, 0.67),
      new THREE.Vector2(0, 0.7),
    ],
    48,
  )
  const handle = new THREE.Mesh(handleGeometry, roseGold)
  handle.castShadow = true
  brush.add(handle)

  const ferruleProfile = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.12, 0),
      new THREE.Vector2(0.14, 0.05),
      new THREE.Vector2(0.19, 0.42),
      new THREE.Vector2(0.18, 0.58),
      new THREE.Vector2(0.145, 0.64),
      new THREE.Vector2(0, 0.64),
    ],
    48,
  )
  const ferrule = new THREE.Mesh(ferruleProfile, champagneGold)
  ferrule.position.y = 0.63
  ferrule.castShadow = true
  brush.add(ferrule)

  const trimGeometry = new THREE.TorusGeometry(0.148, 0.012, 8, 48)
  for (const y of [-1.76, 0.69, 1.22]) {
    const trim = new THREE.Mesh(trimGeometry, y < 0 ? champagneGold : roseGold)
    trim.position.y = y
    trim.rotation.x = Math.PI / 2
    brush.add(trim)
  }

  const bristleCoreGeometry = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.15, 0.02),
      new THREE.Vector2(0.205, 0.18),
      new THREE.Vector2(0.2, 0.43),
      new THREE.Vector2(0.155, 0.68),
      new THREE.Vector2(0.08, 0.84),
      new THREE.Vector2(0, 0.89),
    ],
    40,
  )
  const bristleMaterial = new THREE.MeshPhysicalMaterial({
    color: '#bd927d',
    roughness: 0.82,
    metalness: 0,
    sheen: 0.78,
    sheenColor: '#f4d5c5',
    sheenRoughness: 0.72,
  })
  const core = new THREE.Mesh(bristleCoreGeometry, bristleMaterial)
  core.position.y = 1.2
  brush.add(core)

  const fiberGeometry = new THREE.CylinderGeometry(0.0016, 0.0042, 1, 4, 1, true)
  const fiberMaterial = new THREE.MeshPhysicalMaterial({
    color: '#fff5ee',
    roughness: 0.76,
    metalness: 0,
    sheen: 0.65,
    sheenColor: '#efc3ab',
    vertexColors: true,
  })
  const fibers = new THREE.InstancedMesh(fiberGeometry, fiberMaterial, fiberCount)
  fibers.position.y = 1.2
  fibers.castShadow = true

  const instance = new THREE.Object3D()
  const up = new THREE.Vector3(0, 1, 0)
  const direction = new THREE.Vector3()
  const start = new THREE.Vector3()
  const end = new THREE.Vector3()
  const color = new THREE.Color()

  for (let index = 0; index < fiberCount; index += 1) {
    const angle = index * 2.39996323
    const radial = Math.sqrt((index + 0.5) / fiberCount) * 0.178
    const x = Math.cos(angle) * radial
    const z = Math.sin(angle) * radial
    const jitter = ((index * 17) % 29) / 29
    const length = 0.72 + (1 - radial / 0.178) * 0.22 + jitter * 0.035
    start.set(x, 0.015, z)
    end.set(x * 0.62, length, z * 0.62)
    direction.copy(end).sub(start).normalize()

    instance.position.copy(start).add(end).multiplyScalar(0.5)
    instance.quaternion.setFromUnitVectors(up, direction)
    instance.scale.set(0.78 + jitter * 0.5, length, 0.78 + jitter * 0.5)
    instance.updateMatrix()
    fibers.setMatrixAt(index, instance.matrix)
    color.setHSL(0.065 + jitter * 0.018, 0.22 + jitter * 0.12, 0.52 + jitter * 0.2)
    fibers.setColorAt(index, color)
  }

  fibers.instanceMatrix.needsUpdate = true
  if (fibers.instanceColor) fibers.instanceColor.needsUpdate = true
  brush.add(fibers)
  brush.rotation.set(-0.08, -0.38, -0.17)
  return brush
}

function StaticBrushFallback() {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 360" className="h-full w-full drop-shadow-[0_12px_24px_rgba(59,26,18,0.2)]">
      <defs>
        <linearGradient id="fallback-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#8f4e32" />
          <stop offset="0.28" stopColor="#e0aa81" />
          <stop offset="0.52" stopColor="#fff0df" />
          <stop offset="0.72" stopColor="#b87345" />
          <stop offset="1" stopColor="#653521" />
        </linearGradient>
        <linearGradient id="fallback-bristles" x1="0" x2="1">
          <stop offset="0" stopColor="#7b5144" />
          <stop offset="0.45" stopColor="#f4d8c7" />
          <stop offset="1" stopColor="#a97866" />
        </linearGradient>
      </defs>
      <g transform="rotate(13 90 180)">
        <path d="M78 173 Q90 164 102 173 L97 321 Q90 337 83 321Z" fill="url(#fallback-metal)" />
        <path d="M75 132 Q90 126 105 132 L100 181 Q90 188 80 181Z" fill="url(#fallback-metal)" />
        <path d="M77 135 Q90 139 103 135 M78 177 Q90 182 102 177" fill="none" stroke="#f8dfc7" strokeWidth="2" opacity=".8" />
        <path d="M78 133 Q74 104 79 80 Q83 49 90 36 Q97 50 101 80 Q106 106 102 133Z" fill="url(#fallback-bristles)" />
        <path d="M82 126 Q84 66 90 39 M87 130 Q88 63 90 38 M94 130 Q92 63 90 38 M99 126 Q96 68 90 39" fill="none" stroke="#fff0e2" strokeWidth="1.5" opacity=".7" />
      </g>
    </svg>
  )
}

export default function MakeupBrushScene() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scrollProgress = useRef(0)
  const chapterRef = useRef(0)
  const reduceMotion = useReducedMotion()
  const [webglAvailable, setWebglAvailable] = useState(false)
  const [chapterIndex, setChapterIndex] = useState(0)
  const [mobileLayout, setMobileLayout] = useState(false)

  useEffect(() => {
    const element = canvas.current
    if (!element) return

    const mobile = window.matchMedia('(max-width: 767px)').matches
    setMobileLayout(mobile)
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: element,
        alpha: true,
        antialias: !mobile,
        powerPreference: 'high-performance',
      })
    } catch (error) {
      console.warn('WebGL is unavailable; showing the static makeup brush fallback.', error)
      setWebglAvailable(false)
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(mobile ? 43 : 34, 1, 0.1, 80)
    camera.position.copy(cameraStops[0])

    scene.add(new THREE.HemisphereLight('#fff5f0', '#4b2a20', 1.6))
    const keyLight = new THREE.DirectionalLight('#fff5e9', 3.1)
    keyLight.position.set(3.2, 4.5, 5)
    scene.add(keyLight)
    const roseFill = new THREE.PointLight('#f0b89b', 34, 12, 2)
    roseFill.position.set(-3.2, 0.6, 2.8)
    scene.add(roseFill)
    const rimLight = new THREE.PointLight('#fff8ef', 22, 10, 2)
    rimLight.position.set(1.4, 3.2, -3.2)
    scene.add(rimLight)

    const environment = createStudioEnvironment()
    scene.environment = environment
    scene.environmentIntensity = 1.25
    const brush = createBrush(mobile ? 420 : 920)
    scene.add(brush)

    const pointer = new THREE.Vector2()
    const pointerTarget = new THREE.Vector2()
    const cameraTarget = new THREE.Vector3()
    let visible = true
    let frame = 0
    let disposed = false

    const updateCameraProgress = () => {
      const anchors = sectionIds
        .map((id) => document.getElementById(id))
        .filter((anchor): anchor is HTMLElement => anchor !== null)
      if (anchors.length < 2) {
        scrollProgress.current = 0
        return
      }

      const marker = window.scrollY + window.innerHeight * 0.48
      const positions = anchors.map((anchor) => anchor.getBoundingClientRect().top + window.scrollY)
      let sectionIndex = 0
      while (sectionIndex < positions.length - 2 && marker >= positions[sectionIndex + 1]) sectionIndex += 1
      const span = Math.max(1, positions[sectionIndex + 1] - positions[sectionIndex])
      const withinSection = THREE.MathUtils.clamp((marker - positions[sectionIndex]) / span, 0, 1)
      scrollProgress.current = (sectionIndex + withinSection) / (positions.length - 1)
      const chapter = Math.round(scrollProgress.current * (positions.length - 1))
      if (chapter !== chapterRef.current) {
        chapterRef.current = chapter
        setChapterIndex(chapter)
      }
    }

    const updatePointer = (event: PointerEvent) => {
      if (reduceMotion) return
      pointerTarget.x = THREE.MathUtils.clamp((event.clientX / window.innerWidth - 0.5) * 2, -1, 1)
      pointerTarget.y = THREE.MathUtils.clamp((event.clientY / window.innerHeight - 0.5) * 2, -1, 1)
    }

    const resize = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      if (!width || !height) return
      const isMobile = window.matchMedia('(max-width: 767px)').matches
      setMobileLayout(isMobile)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.75))
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.fov = isMobile ? 43 : 34
      camera.updateProjectionMatrix()
    }

    const render = (time: number) => {
      if (disposed) return
      frame = window.requestAnimationFrame(render)
      if (!visible || document.visibilityState === 'hidden') return

      const progress = scrollProgress.current * (cameraStops.length - 1)
      const stopIndex = Math.min(Math.floor(progress), cameraStops.length - 2)
      const blend = progress - stopIndex
      cameraTarget.copy(cameraStops[stopIndex]).lerp(cameraStops[stopIndex + 1], blend)
      camera.position.lerp(cameraTarget, reduceMotion ? 1 : 0.035)
      camera.lookAt(0, 0.05, 0)

      pointer.lerp(pointerTarget, reduceMotion ? 1 : 0.045)
      const rotationEase = reduceMotion ? 1 : 0.04
      brush.rotation.x = THREE.MathUtils.lerp(brush.rotation.x, -0.08 + pointer.y * 0.1, rotationEase)
      brush.rotation.y = THREE.MathUtils.lerp(brush.rotation.y, -0.38 + progress * 0.88 + pointer.x * 0.28, rotationEase)
      brush.rotation.z = THREE.MathUtils.lerp(brush.rotation.z, -0.17 + pointer.x * 0.08, rotationEase)
      brush.position.y = reduceMotion ? 0 : Math.sin(time * 0.00055) * 0.045

      renderer.render(scene, camera)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(element.parentElement ?? element)
    const onContextLost = (event: Event) => {
      event.preventDefault()
      visible = false
      setWebglAvailable(false)
    }

    element.addEventListener('webglcontextlost', onContextLost)
    window.addEventListener('scroll', updateCameraProgress, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    if (!reduceMotion) window.addEventListener('pointermove', updatePointer, { passive: true })
    resize()
    updateCameraProgress()
    setWebglAvailable(true)
    frame = window.requestAnimationFrame(render)

    return () => {
      disposed = true
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      element.removeEventListener('webglcontextlost', onContextLost)
      window.removeEventListener('scroll', updateCameraProgress)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', updatePointer)
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
        else object.material.dispose()
      })
      environment.dispose()
      renderer.dispose()
    }
  }, [reduceMotion])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-[17vh] z-20 h-44 w-24 mix-blend-multiply sm:h-52 sm:w-32 lg:top-[12vh] lg:h-[76vh] lg:w-[min(14vw,13rem)]"
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
      animate={{
        opacity: (mobileLayout ? [0.09, 0.14, 0.16, 0.08] : [0.24, 0.32, 0.38, 0.12])[chapterIndex],
        y: 0,
        scale: 1,
      }}
      transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <canvas ref={canvas} className="h-full w-full" />
      {!webglAvailable && <div className="absolute inset-0"><StaticBrushFallback /></div>}
    </motion.div>
  )
}
