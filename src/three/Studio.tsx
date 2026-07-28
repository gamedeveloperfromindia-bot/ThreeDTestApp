import { Environment, Lightformer } from '@react-three/drei'

/**
 * Reflections for the metal/glass materials without fetching an HDRI from a
 * CDN — the environment is baked once from Lightformer geometry, so the app
 * works fully offline.
 */
export function StudioEnv({ intensity = 1 }: { intensity?: number }) {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#101014']} />
      {/* broad key from above */}
      <Lightformer
        form="rect"
        intensity={3.4 * intensity}
        color="#ffffff"
        scale={[10, 6, 1]}
        position={[0, 6, 2]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
      {/* warm rim, echoing the brand orange */}
      <Lightformer
        form="rect"
        intensity={3.2 * intensity}
        color="#ffd9c2"
        scale={[6, 6, 1]}
        position={[6, 1, -3]}
        rotation={[0, -Math.PI / 2.4, 0]}
      />
      {/* cool fill so the steel does not go flat */}
      <Lightformer
        form="rect"
        intensity={2.4 * intensity}
        color="#dbe6ff"
        scale={[6, 6, 1]}
        position={[-6, 1, -2]}
        rotation={[0, Math.PI / 2.4, 0]}
      />
      <Lightformer
        form="rect"
        intensity={2 * intensity}
        color="#ffffff"
        scale={[8, 4, 1]}
        position={[0, 0, 7]}
        rotation={[0, 0, 0]}
      />
    </Environment>
  )
}

/** The direct lights that produce the contact shadow and specular highlights. */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#ffd9c2" />
    </>
  )
}
