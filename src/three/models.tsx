import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { ModelKind } from '../data/products'

/**
 * Every product is built from primitives — no external assets to download and
 * nothing to license. Each model is authored roughly 2 units tall and centred
 * on the origin so the shared framing code can treat them interchangeably.
 */

const steel = (color = '#c9ccd2') =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.72, roughness: 0.34 })

const matte = (color: string, roughness = 0.65) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.05, roughness })

const glass = (color = '#111318') =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.4, roughness: 0.08 })

/* --------------------------------------------------------- refrigerator */

export function Refrigerator({ color = '#c9ccd2' }: { color?: string }) {
  const body = useMemo(() => steel(color), [color])
  const trim = useMemo(() => matte('#2a2c31', 0.4), [])
  const dark = useMemo(() => matte('#16181c', 0.5), [])

  return (
    <group>
      {/* carcass — the doors sit proud of it, so the gaps read as real seams
          instead of decals painted on a single slab */}
      <RoundedBox args={[1.15, 2.1, 0.74]} radius={0.05} smoothness={4} material={body} castShadow receiveShadow />

      {/* two French doors above */}
      {[-0.2875, 0.2875].map((x) => (
        <RoundedBox
          key={x}
          args={[0.545, 1.26, 0.09]}
          radius={0.025}
          smoothness={4}
          position={[x, 0.39, 0.365]}
          material={body}
          castShadow
        />
      ))}
      {/* freezer drawer below */}
      <RoundedBox
        args={[1.12, 0.72, 0.09]}
        radius={0.025}
        smoothness={4}
        position={[0, -0.66, 0.365]}
        material={body}
        castShadow
      />

      {/* handles, flanking the centre seam */}
      {[-0.085, 0.085].map((x) => (
        <mesh key={x} position={[x, 0.36, 0.44]} castShadow>
          <boxGeometry args={[0.04, 0.78, 0.05]} />
          <primitive object={trim} attach="material" />
        </mesh>
      ))}
      <mesh position={[0, -0.45, 0.44]} castShadow>
        <boxGeometry args={[0.66, 0.04, 0.05]} />
        <primitive object={trim} attach="material" />
      </mesh>

      {/* water & ice dispenser panel, flush with the left-hand door face */}
      <mesh position={[-0.3, 0.52, 0.413]}>
        <boxGeometry args={[0.34, 0.48, 0.01]} />
        <primitive object={dark} attach="material" />
      </mesh>
      <mesh position={[-0.3, 0.68, 0.42]}>
        <boxGeometry args={[0.24, 0.1, 0.008]} />
        <meshStandardMaterial color="#3d6cf0" emissive="#2b52c8" emissiveIntensity={0.7} />
      </mesh>

      {/* feet */}
      {[-0.45, 0.45].map((x) =>
        [-0.28, 0.28].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -1.09, z]}>
            <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
            <primitive object={dark} attach="material" />
          </mesh>
        )),
      )}
    </group>
  )
}

/* ------------------------------------------------------------ smartphone */

export function Smartphone({ color = '#b9b6ae' }: { color?: string }) {
  const frame = useMemo(
    () => new THREE.MeshStandardMaterial({ color, metalness: 0.9, roughness: 0.25 }),
    [color],
  )
  const screen = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0b0c10',
        metalness: 0.5,
        roughness: 0.06,
        emissive: '#16233a',
        emissiveIntensity: 0.35,
      }),
    [],
  )
  const lens = useMemo(() => glass('#0d1014'), [])

  return (
    <group>
      <RoundedBox args={[0.95, 1.95, 0.1]} radius={0.13} smoothness={6} material={frame} castShadow receiveShadow />
      {/* display */}
      <RoundedBox args={[0.88, 1.88, 0.02]} radius={0.11} smoothness={6} position={[0, 0, 0.05]} material={screen} />
      {/* dynamic island */}
      <RoundedBox args={[0.2, 0.055, 0.01]} radius={0.027} smoothness={4} position={[0, 0.79, 0.062]}>
        <meshStandardMaterial color="#05060a" />
      </RoundedBox>
      {/* camera plateau */}
      <RoundedBox args={[0.42, 0.42, 0.05]} radius={0.1} smoothness={5} position={[-0.24, 0.68, -0.07]} material={frame} />
      {[
        [-0.34, 0.78],
        [-0.14, 0.78],
        [-0.24, 0.58],
      ].map(([x, y], i) => (
        <group key={i} position={[x, y, -0.1]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.03, 20]} />
            <primitive object={frame} attach="material" />
          </mesh>
          <mesh position={[0, 0, -0.018]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.012, 20]} />
            <primitive object={lens} attach="material" />
          </mesh>
        </group>
      ))}
      {/* side buttons */}
      <mesh position={[0.48, 0.35, 0]}>
        <boxGeometry args={[0.015, 0.3, 0.06]} />
        <primitive object={frame} attach="material" />
      </mesh>
      <mesh position={[-0.48, 0.15, 0]}>
        <boxGeometry args={[0.015, 0.18, 0.06]} />
        <primitive object={frame} attach="material" />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------- washing machine */

export function WashingMachine() {
  const body = useMemo(() => matte('#f2f3f5', 0.45), [])
  const dark = useMemo(() => matte('#22242a', 0.5), [])
  return (
    <group>
      <RoundedBox args={[1.25, 1.6, 1.05]} radius={0.06} smoothness={4} material={body} castShadow receiveShadow />
      {/* control panel */}
      <mesh position={[0, 0.6, 0.53]}>
        <boxGeometry args={[1.22, 0.3, 0.02]} />
        <primitive object={dark} attach="material" />
      </mesh>
      <mesh position={[0.42, 0.6, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.04, 24]} />
        <meshStandardMaterial color="#c9ccd2" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.25, 0.6, 0.55]}>
        <boxGeometry args={[0.42, 0.1, 0.01]} />
        <meshStandardMaterial color="#3d6cf0" emissive="#2b52c8" emissiveIntensity={0.5} />
      </mesh>
      {/* porthole */}
      <mesh position={[0, -0.18, 0.53]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 32]} />
        <meshStandardMaterial color="#d5d7db" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.18, 0.57]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.04, 32]} />
        <meshStandardMaterial color="#1b1d22" metalness={0.3} roughness={0.08} />
      </mesh>
    </group>
  )
}

/* ---------------------------------------------------------------- microwave */

export function Microwave() {
  const body = useMemo(() => steel('#3a3d44'), [])
  const panel = useMemo(() => matte('#17191d', 0.4), [])
  return (
    <group>
      <RoundedBox args={[1.5, 0.85, 1.0]} radius={0.05} smoothness={4} material={body} castShadow receiveShadow />
      <mesh position={[-0.18, 0, 0.51]}>
        <boxGeometry args={[1.0, 0.66, 0.02]} />
        <primitive object={panel} attach="material" />
      </mesh>
      <mesh position={[0.52, 0.1, 0.51]}>
        <boxGeometry args={[0.34, 0.2, 0.02]} />
        <meshStandardMaterial color="#2b52c8" emissive="#3d6cf0" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.52, -0.18, 0.53]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.04, 24]} />
        <meshStandardMaterial color="#c9ccd2" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  )
}

/* ---------------------------------------------------------------------- tv */

export function Television() {
  const bezel = useMemo(() => matte('#1a1c20', 0.4), [])
  return (
    <group>
      <RoundedBox args={[2.3, 1.35, 0.06]} radius={0.03} smoothness={4} position={[0, 0.35, 0]} material={bezel} castShadow />
      <mesh position={[0, 0.35, 0.035]}>
        <planeGeometry args={[2.22, 1.27]} />
        <meshStandardMaterial color="#12233f" emissive="#1e4b8f" emissiveIntensity={0.75} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.2, 12]} />
        <primitive object={bezel} attach="material" />
      </mesh>
      <mesh position={[0, -0.53, 0]}>
        <boxGeometry args={[1.0, 0.05, 0.4]} />
        <primitive object={bezel} attach="material" />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ blender */

export function Blender() {
  const base = useMemo(() => matte('#1e2025', 0.45), [])
  const jar = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#dfe6ee',
        transmission: 0.85,
        thickness: 0.4,
        roughness: 0.12,
        ior: 1.4,
        transparent: true,
        opacity: 0.6,
      }),
    [],
  )
  return (
    <group>
      <RoundedBox args={[0.7, 0.55, 0.62]} radius={0.1} smoothness={4} position={[0, -0.62, 0]} material={base} castShadow receiveShadow />
      <mesh position={[0.22, -0.6, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.04, 20]} />
        <meshStandardMaterial color="#c9ccd2" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0]} material={jar} castShadow>
        <cylinderGeometry args={[0.36, 0.3, 0.85, 28, 1, true]} />
      </mesh>
      <mesh position={[0, -0.35, 0]} material={jar}>
        <cylinderGeometry args={[0.3, 0.3, 0.06, 28]} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.38, 0.36, 0.12, 28]} />
        <primitive object={base} attach="material" />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ speaker */

export function Speaker() {
  const shell = useMemo(() => matte('#26282e', 0.55), [])
  return (
    <group>
      <mesh material={shell} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.5, 1.5, 40]} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.43, 0.43, 0.5, 40]} />
        <meshStandardMaterial color="#3a3d45" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.04, 40]} />
        <meshStandardMaterial color="#f4621f" emissive="#f4621f" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

/* ----------------------------------------------------------------------- ac */

export function AirConditioner() {
  const body = useMemo(() => matte('#fbfbfc', 0.4), [])
  return (
    <group>
      <RoundedBox args={[2.1, 0.62, 0.5]} radius={0.16} smoothness={5} material={body} castShadow receiveShadow />
      <mesh position={[0, -0.22, 0.2]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.8, 0.14, 0.03]} />
        <meshStandardMaterial color="#e6e8ec" roughness={0.5} />
      </mesh>
      <mesh position={[0.72, 0.08, 0.26]}>
        <boxGeometry args={[0.4, 0.12, 0.01]} />
        <meshStandardMaterial color="#3d6cf0" emissive="#3d6cf0" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ chooser */

export function ProductModel({ kind, color }: { kind: ModelKind; color?: string }) {
  switch (kind) {
    case 'refrigerator':
      return <Refrigerator color={color} />
    case 'smartphone':
      return <Smartphone color={color} />
    case 'washer':
      return <WashingMachine />
    case 'microwave':
      return <Microwave />
    case 'tv':
      return <Television />
    case 'blender':
      return <Blender />
    case 'speaker':
      return <Speaker />
    case 'ac':
      return <AirConditioner />
  }
}
