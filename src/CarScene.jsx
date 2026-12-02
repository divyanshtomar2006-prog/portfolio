
import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

function Car() {
  const carRef = useRef(null)

  useFrame((state, delta) => {
    if (carRef.current) {
      carRef.current.rotation.y += delta * 0.12
    }
  })

  const bodyMaterial = {
    color: '#aeb5b4',
    metalness: 0.48,
    roughness: 0.32,
  }

  return (
    <group ref={carRef} position={[0, 0.4, 0]} scale={1.1}>
      {/* Main body */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.48, 1.15]} />
        <meshStandardMaterial {...bodyMaterial} />
      </mesh>

      {/* Front hood */}
      <mesh position={[0.83, 0.7, 0]} castShadow>
        <boxGeometry args={[0.8, 0.22, 1.08]} />
        <meshStandardMaterial
          color="#c2c8c5"
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>

      {/* Cabin */}
      <mesh position={[-0.22, 1.02, 0]} castShadow>
        <boxGeometry args={[1.15, 0.52, 0.9]} />
        <meshPhysicalMaterial
          color="#64777c"
          metalness={0.25}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Roof */}
      <mesh position={[-0.22, 1.3, 0]} castShadow>
        <boxGeometry args={[0.82, 0.08, 0.82]} />
        <meshStandardMaterial
          color="#d2d5d1"
          metalness={0.6}
          roughness={0.28}
        />
      </mesh>

      {/* Wheels and rims */}
      {[-0.78, 0.78].map((x) =>
        [-0.65, 0.65].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0.25, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.28, 0.18, 32]} />
              <meshStandardMaterial
                color="#171a1b"
                roughness={0.85}
              />
            </mesh>

            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.19, 32]} />
              <meshStandardMaterial
                color="#d5d9d5"
                metalness={0.8}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))
      )}

      {/* Headlights */}
      {[-0.36, 0.36].map((z) => (
        <mesh key={z} position={[1.27, 0.62, z]}>
          <boxGeometry args={[0.035, 0.1, 0.22]} />
          <meshStandardMaterial
            color="#fff8e8"
            emissive="#fff1c9"
            emissiveIntensity={1.1}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Front grille */}
      <mesh position={[1.27, 0.43, 0]}>
        <boxGeometry args={[0.025, 0.13, 0.48]} />
        <meshStandardMaterial
          color="#303637"
          metalness={0.55}
          roughness={0.4}
        />
      </mesh>

      {/* Rear light */}
      <mesh position={[-1.27, 0.58, 0]}>
        <boxGeometry args={[0.035, 0.09, 0.65]} />
        <meshStandardMaterial
          color="#8c3330"
          emissive="#5c1714"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  )
}

function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={3}
        position={[0, 5, -5]}
        scale={[10, 5, 1]}
      />

      <Lightformer
        form="rect"
        intensity={2}
        position={[-5, 2, 2]}
        scale={[5, 4, 1]}
      />

      <Lightformer
        form="rect"
        intensity={2}
        position={[5, 2, 2]}
        scale={[5, 4, 1]}
      />

      <Lightformer
        form="rect"
        intensity={3}
        position={[0, 3, 5]}
        scale={[8, 3, 1]}
      />
    </Environment>
  )
}

function FloatingWorld() {
  const floatRef = useRef(null)

  useFrame((state) => {
    if (floatRef.current) {
      floatRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.08

      floatRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.015
    }
  })

  return (
    <group ref={floatRef}>
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.7, 0.28, 64]} />
        <meshStandardMaterial
          color="#484a46"
          metalness={0.3}
          roughness={0.58}
        />
      </mesh>

      <Car />
    </group>
  )
}

function CameraControls() {
  const { camera, gl } = useThree()
  const controlsRef = useRef(null)

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement)

    controls.enablePan = false
    controls.minDistance = 6
    controls.maxDistance = 11
    controls.minPolarAngle = Math.PI / 3
    controls.maxPolarAngle = Math.PI / 2
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.35

    controlsRef.current = controls

    return () => {
      controls.dispose()
      controlsRef.current = null
    }
  }, [camera, gl])

  useFrame((_, delta) => {
    controlsRef.current?.update(delta)
  })

  return null
}

function World() {
  return (
    <>
      <color attach="background" args={['#242522']} />
      <fog attach="fog" args={['#242522', 12, 25]} />

      <StudioEnvironment />

      <ambientLight intensity={0.65} />

      <hemisphereLight
        color="#f3f5f4"
        groundColor="#55534d"
        intensity={1.2}
      />

      <directionalLight
        position={[4, 8, 5]}
        intensity={3}
        color="#fff6e8"
        castShadow
      />

      <directionalLight
        position={[-5, 4, -4]}
        intensity={2}
        color="#c4d0d6"
      />

      <pointLight
        position={[0, 5, 4]}
        color="#ffffff"
        intensity={35}
      />

      <FloatingWorld />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.16, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <shadowMaterial transparent opacity={0.22} />
      </mesh>

      <CameraControls />
    </>
  )
}

export default function CarScene() {
  return (
    <Canvas
      camera={{ position: [7, 5, 8], fov: 38 }}
      dpr={[1, 1.25]}
      shadows
      gl={{ antialias: true, alpha: false }}
    >
      <World />
    </Canvas>
  )
}
