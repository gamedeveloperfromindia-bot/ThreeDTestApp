import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float } from '@react-three/drei'
import type { Group } from 'three'
import { StudioEnv, StudioLights } from './Studio'
import {
  AirConditioner,
  Blender,
  Microwave,
  Refrigerator,
  Smartphone,
  Speaker,
  Television,
  WashingMachine,
} from './models'

/** The hero product line-up on its podium, drifting slowly. */
function Cluster() {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = Math.sin(t * 0.18) * 0.22
    ref.current.position.y = Math.sin(t * 0.6) * 0.02
  })

  return (
    <group ref={ref}>
      <group position={[-1.9, 0.05, -0.5]} rotation={[0, 0.42, 0]} scale={0.86}>
        <WashingMachine />
      </group>
      <group position={[-0.35, 0.28, -0.15]} rotation={[0, 0.12, 0]} scale={0.98}>
        <Refrigerator />
      </group>
      <group position={[1.5, 0.55, 0.35]} rotation={[0, -0.35, 0.06]} scale={0.92}>
        <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
          <Smartphone />
        </Float>
      </group>
      <group position={[2.35, -0.42, -0.5]} rotation={[0, -0.55, 0]} scale={0.62}>
        <Microwave />
      </group>
      <group position={[0.75, -0.62, 0.7]} rotation={[0, 0.3, 0]} scale={0.7}>
        <Blender />
      </group>
      <group position={[-1.15, -0.55, 0.85]} rotation={[0, 0.6, 0]} scale={0.5}>
        <Speaker />
      </group>
      <group position={[2.55, 0.95, -1.2]} rotation={[0, -0.5, 0]} scale={0.42}>
        <AirConditioner />
      </group>
      <group position={[-2.7, 0.7, -1.4]} rotation={[0, 0.6, 0]} scale={0.42}>
        <Television />
      </group>
    </group>
  )
}

/** Rounded white plinth the products stand on. */
function Podium() {
  return (
    <group position={[0, -1.34, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[3.2, 3.3, 0.22, 64]} />
        <meshStandardMaterial color="#ffffff" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[3.3, 3.3, 0.06, 64]} />
        <meshStandardMaterial color="#efeff2" roughness={0.7} />
      </mesh>
    </group>
  )
}

export function SplashHero({ className }: { className?: string }) {
  return (
    <Canvas
      className={className}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.55, 7.4], fov: 34 }}
      resize={{ offsetSize: true }}
    >
      <Suspense fallback={null}>
        <StudioLights />
        <StudioEnv />
        <Cluster />
        <Podium />
        <ContactShadows
          position={[0, -1.22, 0]}
          opacity={0.42}
          scale={11}
          blur={2.6}
          far={4}
          color="#5a4a40"
        />
      </Suspense>
    </Canvas>
  )
}
