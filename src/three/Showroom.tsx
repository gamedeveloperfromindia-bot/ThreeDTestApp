import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { Group, Mesh } from 'three'
import { ProductModel } from './models'
import { BASE_OFFSET, PEDESTAL, SHOWROOM_SCALE } from './framing'
import {
  SHOWROOM_SECTIONS,
  colorFor,
  productsInSection,
  sectionById,
  type Product,
  type SectionId,
} from '../data/products'
import { useStore } from '../store'

const EYE = 1.62
const DECK_H = 0.22

/** Bay geometry, derived once so the camera and the fixtures agree. */
function bayLayout(section: (typeof SHOWROOM_SECTIONS)[number]) {
  const products = productsInSection(section.id)
  const slots = products.map((p, i) => {
    const t = i - (products.length - 1) / 2
    return {
      product: p,
      x: t * section.span,
      // A shallow arc — the ends step toward the viewer so nothing is hidden
      // behind anything else and every product is directly clickable.
      z: section.z + Math.abs(t) * 0.34,
      rotation: -t * 0.13,
    }
  })
  const width = (products.length - 1) * section.span + 2.2
  const depth = 3.4
  return { slots, width, depth, standoff: 6 + width * 0.52 }
}

/* ------------------------------------------------------------- fixtures */

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -24]} receiveShadow>
      <planeGeometry args={[26, 84]} />
      <meshStandardMaterial color="#d9d3c9" roughness={0.42} metalness={0.15} />
    </mesh>
  )
}

/** Recessed ceiling strips that give the room its warm, even wash. */
function Ceiling() {
  return (
    <group>
      <mesh position={[0, 4.2, -24]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[26, 84]} />
        <meshStandardMaterial color="#eceaea" roughness={0.9} />
      </mesh>
      {Array.from({ length: 20 }, (_, i) => (
        <mesh key={i} position={[0, 4.16, 2 - i * 3.4]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 0.34]} />
          <meshStandardMaterial
            color="#fff4e6"
            emissive="#ffd9ad"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      ))}
      {[-5.2, 5.2].map((x) =>
        Array.from({ length: 20 }, (_, i) => (
          <mesh key={`${x}-${i}`} position={[x, 4.15, 2 - i * 3.4]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial
              color="#fff1dc"
              emissive="#ffc98f"
              emissiveIntensity={3}
              toneMapped={false}
            />
          </mesh>
        )),
      )}
    </group>
  )
}

/** Columns and walls that give the aisle its length. */
function Shell() {
  const column = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f4f1ec', roughness: 0.85 }),
    [],
  )
  return (
    <group>
      {[-6.6, 6.6].map((x) =>
        Array.from({ length: 14 }, (_, i) => (
          <mesh key={`c${x}-${i}`} position={[x, 1.9, -1 - i * 4.2]} material={column} castShadow>
            <boxGeometry args={[0.7, 4.4, 0.7]} />
          </mesh>
        )),
      )}
      {[-8.4, 8.4].map((x, i) => (
        <mesh key={`w${i}`} position={[x, 2.2, -24]} rotation={[0, i ? -Math.PI / 2 : Math.PI / 2, 0]}>
          <planeGeometry args={[84, 5]} />
          <meshStandardMaterial color="#efece7" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 2.2, -58]}>
        <planeGeometry args={[18, 5]} />
        <meshStandardMaterial color="#e9e5df" roughness={0.95} />
      </mesh>
    </group>
  )
}

/* --------------------------------------------------------- interactive */

type SlotProps = {
  product: Product
  position: [number, number, number]
  rotation: number
  /** Ava walked the shopper here specifically for this one. */
  focused?: boolean
  onSelect: (p: Product) => void
  onHover: (p: Product | null) => void
}

/**
 * One product standing on a plinth. Hovering lifts it and lights the base ring;
 * clicking opens the product view.
 */
function ProductSlot({
  product,
  position,
  rotation,
  focused = false,
  onSelect,
  onHover,
}: SlotProps) {
  const ref = useRef<Group>(null)
  const ringRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const variants = useStore((s) => s.variant)

  const scale = SHOWROOM_SCALE[product.model]
  const plinth = PEDESTAL[product.model]
  const lift = plinth.h + BASE_OFFSET[product.model] * scale
  const color = colorFor(product, variants)

  useEffect(() => {
    if (!hovered) return
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = ''
    }
  }, [hovered])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime

    if (ref.current) {
      const goal = hovered ? 0.16 : focused ? 0.06 + Math.sin(t * 1.8) * 0.035 : 0
      ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, goal, 6, dt)
      ref.current.rotation.y = THREE.MathUtils.damp(
        ref.current.rotation.y,
        rotation + (hovered || focused ? Math.sin(t * 0.8) * 0.35 : 0),
        3,
        dt,
      )
    }

    // The focus ring breathes so the product Ava mentioned is unmistakable.
    if (ringRef.current && focused && !hovered) {
      const mat = ringRef.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.7 + (Math.sin(t * 2.6) * 0.5 + 0.5) * 1.1
      mat.opacity = 0.75 + (Math.sin(t * 2.6) * 0.5 + 0.5) * 0.25
    }
  })

  return (
    <group position={position}>
      {/* individual plinth for the small products */}
      {plinth.h > 0 && (
        <RoundedBox
          args={[plinth.w, plinth.h, plinth.d]}
          radius={0.04}
          smoothness={4}
          position={[0, plinth.h / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={hovered ? '#fbf1ea' : '#f4f1ea'} roughness={0.7} />
        </RoundedBox>
      )}

      {/* base ring — lit on hover, pulsing when Ava has singled this one out */}
      <mesh ref={ringRef} position={[0, plinth.h + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[plinth.h > 0 ? 0.3 : 0.72, plinth.h > 0 ? 0.36 : 0.86, 40]} />
        <meshStandardMaterial
          color={hovered || focused ? '#f4621f' : '#d8d1c6'}
          emissive="#f4621f"
          emissiveIntensity={hovered ? 1.2 : 0}
          transparent
          opacity={hovered ? 1 : 0.5}
        />
      </mesh>

      {/* a soft spotlight pool under the focused product */}
      {focused && (
        <mesh position={[0, plinth.h + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={plinth.h > 0 ? [0.34, 32] : [0.84, 32]} />
          <meshBasicMaterial color="#f4621f" transparent opacity={0.14} />
        </mesh>
      )}

      <group
        ref={ref}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          onHover(product)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          onHover(null)
        }}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(product)
        }}
      >
        <group position={[0, lift, 0]} scale={scale}>
          <ProductModel kind={product.model} color={color} />
        </group>
      </group>
    </group>
  )
}

/** A whole bay: the display deck plus every product standing on it. */
function Bay({
  section,
  focusId,
  onSelect,
  onHover,
}: {
  section: (typeof SHOWROOM_SECTIONS)[number]
  focusId?: string | null
  onSelect: (p: Product) => void
  onHover: (p: Product | null) => void
}) {
  const { slots, width, depth } = bayLayout(section)

  return (
    <group>
      <RoundedBox
        args={[width, DECK_H, depth]}
        radius={0.05}
        smoothness={4}
        position={[0, DECK_H / 2, section.z + 0.3]}
        receiveShadow
      >
        <meshStandardMaterial color="#efeae2" roughness={0.7} />
      </RoundedBox>
      {/* brand stripe along the front edge of the deck */}
      <mesh position={[0, DECK_H - 0.01, section.z + 0.3 + depth / 2 - 0.06]}>
        <boxGeometry args={[width - 0.5, 0.025, 0.11]} />
        <meshStandardMaterial color="#f4621f" emissive="#f4621f" emissiveIntensity={0.35} />
      </mesh>

      {slots.map((s) => (
        <ProductSlot
          key={s.product.id}
          product={s.product}
          position={[s.x, DECK_H, s.z]}
          rotation={s.rotation}
          focused={s.product.id === focusId}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  )
}

/* --------------------------------------------------- path + camera walk */

const PATH_FROM = 3
const PATH_TO = -54
const PATH_STEP = 1.15
const PATH_COUNT = Math.floor((PATH_FROM - PATH_TO) / PATH_STEP)

/** Dots light up only between the camera and the bay it is heading for. */
function GuidedPath({ targetZ, standoff }: { targetZ: number; standoff: number }) {
  const ref = useRef<Group>(null)

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const camZ = state.camera.position.z
    const stopZ = targetZ + standoff * 0.45

    ref.current.children.forEach((child, i) => {
      const dot = child as Mesh
      const z = PATH_FROM - i * PATH_STEP
      const active = z <= camZ - 1 && z >= stopZ
      // a pulse of light running away from the camera
      const pulse = active ? Math.max(0, 1 - ((t * 1.5 - i * 0.16) % 2.4)) : 0
      const mat = dot.material as THREE.MeshStandardMaterial
      mat.opacity = active ? 0.55 + pulse * 0.45 : 0.06
      mat.emissiveIntensity = active ? 0.35 + pulse * 0.9 : 0
      dot.scale.setScalar(active ? 1 + pulse * 0.35 : 0.7)
    })
  })

  return (
    <group ref={ref}>
      {Array.from({ length: PATH_COUNT }, (_, i) => (
        <mesh key={i} position={[0, 0.015, PATH_FROM - i * PATH_STEP]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.17, 18]} />
          <meshStandardMaterial
            color="#f4621f"
            emissive="#f4621f"
            emissiveIntensity={0.9}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

/** Walks the camera down the aisle to the selected bay and reports arrival. */
function TourCamera({
  targetZ,
  standoff,
  focusX,
  onArrive,
}: {
  targetZ: number
  standoff: number
  /** Drift toward this x so a singled-out product ends up centre frame. */
  focusX: number
  onArrive: () => void
}) {
  const announced = useRef(false)

  useEffect(() => {
    announced.current = false
  }, [targetZ])

  useFrame((state, dt) => {
    const cam = state.camera
    const goal = targetZ + standoff
    cam.position.z = THREE.MathUtils.damp(cam.position.z, goal, 1.1, dt)
    // Drift only part-way toward a focused product. Centring on it fully
    // shoves the rest of the bay out of frame, and the pulsing spotlight
    // already makes clear which one Ava meant.
    const lane = focusX * 0.35
    cam.position.x = THREE.MathUtils.damp(cam.position.x, lane, 1.6, dt)
    cam.position.y = EYE + Math.sin(state.clock.elapsedTime * 1.1) * 0.02
    cam.lookAt(lane, 1.15, targetZ)

    if (!announced.current && Math.abs(cam.position.z - goal) < 0.3) {
      announced.current = true
      onArrive()
    }
  })

  return null
}

/* ---------------------------------------------------------------- scene */

export function Showroom({
  section,
  focusId,
  onSelect,
  onHover,
  onArrive,
  className,
}: {
  section: SectionId
  focusId?: string | null
  onSelect: (product: Product) => void
  onHover?: (product: Product | null) => void
  onArrive?: () => void
  className?: string
}) {
  const target = sectionById(section)
  const { standoff, slots } = bayLayout(target)
  const focusX = slots.find((s) => s.product.id === focusId)?.x ?? 0
  const noop = () => {}

  return (
    <Canvas
      className={className}
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true }}
      camera={{ position: [0, EYE, 4.6], fov: 55 }}
      resize={{ offsetSize: true }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={['#efeae3']} />
        <fog attach="fog" args={['#eee8e0', 14, 40]} />

        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 8, 4]} intensity={1.05} castShadow />
        <pointLight position={[0, 3.4, target.z]} intensity={26} distance={18} color="#ffd9ad" />
        <pointLight position={[0, 3.4, target.z + 9]} intensity={20} distance={16} color="#ffd9ad" />

        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={4} color="#fff1e0" scale={[14, 8, 1]} position={[0, 8, -6]} rotation={[-Math.PI / 2, 0, 0]} />
          <Lightformer form="rect" intensity={2} color="#ffffff" scale={[8, 6, 1]} position={[0, 2, 8]} />
        </Environment>

        <Floor />
        <Ceiling />
        <Shell />

        {SHOWROOM_SECTIONS.map((s) => (
          <Bay
            key={s.id}
            section={s}
            focusId={s.id === section ? focusId : null}
            onSelect={onSelect}
            onHover={onHover ?? noop}
          />
        ))}

        <GuidedPath targetZ={target.z} standoff={standoff} />
        <TourCamera
          targetZ={target.z}
          standoff={standoff}
          focusX={focusX}
          onArrive={onArrive ?? noop}
        />
      </Suspense>
    </Canvas>
  )
}
