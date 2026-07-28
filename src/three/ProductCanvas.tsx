import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { Group } from 'three'
import { StudioEnv, StudioLights } from './Studio'
import { ProductModel } from './models'
import { MODEL_FRAMING } from './framing'
import type { ModelKind } from '../data/products'

function Spinner({
  kind,
  color,
  spin,
  tilt = 0,
}: {
  kind: ModelKind
  color?: string
  spin: boolean
  tilt?: number
}) {
  const ref = useRef<Group>(null)
  const framing = MODEL_FRAMING[kind]

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    // A slow sway rather than a full turn: the product is always presentable
    // from the front, but never looks like a static image.
    if (spin) ref.current.rotation.y = tilt + Math.sin(t * 0.45) * 0.14
    ref.current.position.y = framing.y + Math.sin(t * 0.9) * 0.025
  })

  return (
    <group ref={ref} scale={framing.scale} rotation={[0, tilt, 0]}>
      <ProductModel kind={kind} color={color} />
    </group>
  )
}

export function ProductCanvas({
  kind,
  color,
  interactive = false,
  spin = true,
  tilt = 0.5,
  className,
}: {
  kind: ModelKind
  color?: string
  /** Enables orbit/zoom — used by the full-screen 3D viewer. */
  interactive?: boolean
  spin?: boolean
  tilt?: number
  className?: string
}) {
  return (
    <Canvas
      className={className}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      // Long-ish lens: keeps the product's edges from shearing outward.
      camera={{ position: [0, 0.3, 6.4], fov: 26 }}
      // Screens render inside a CSS `transform: scale()`, which makes
      // getBoundingClientRect report the scaled size. Measuring offsetWidth
      // instead keeps the drawing buffer matched to the layout box.
      resize={{ offsetSize: true }}
    >
      <Suspense fallback={null}>
        <StudioLights />
        <StudioEnv />
        <Spinner kind={kind} color={color} spin={spin} tilt={tilt} />
        <ContactShadows
          position={[0, -1.18, 0]}
          opacity={0.34}
          scale={7}
          blur={2.4}
          far={3}
          color="#4a3f38"
        />
        {interactive && (
          <OrbitControls
            enablePan={false}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 1.7}
            minDistance={3}
            maxDistance={8}
            enableDamping
            dampingFactor={0.08}
          />
        )}
      </Suspense>
    </Canvas>
  )
}
