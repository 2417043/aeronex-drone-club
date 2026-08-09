import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Rotor({ position }) {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 26
  })
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
        <meshStandardMaterial color="#0d1425" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={ref} position={[0, 0.05, 0]}>
        <boxGeometry args={[0.9, 0.02, 0.06]} />
        <meshStandardMaterial color="#5df6ff" emissive="#00e5ff" emissiveIntensity={0.6} transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function Arm({ rotation, armColor }) {
  return (
    <group rotation={rotation}>
      <mesh position={[0.65, 0, 0]}>
        <boxGeometry args={[1.3, 0.06, 0.09]} />
        <meshStandardMaterial color={armColor} metalness={0.6} roughness={0.35} />
      </mesh>
      <Rotor position={[1.3, 0.06, 0]} />
    </group>
  )
}

export default function DroneModel({ scale = 1 }) {
  const bodyRef = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 1.2) * 0.08
      bodyRef.current.rotation.z = Math.sin(t * 0.6) * 0.02
      bodyRef.current.rotation.x = Math.cos(t * 0.5) * 0.015
    }
  })

  const armColor = '#131c30'

  return (
    <group ref={bodyRef} scale={scale}>
      {/* Central body */}
      <mesh>
        <boxGeometry args={[0.6, 0.16, 0.6]} />
        <meshStandardMaterial color="#0f1729" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.36, 0.05, 0.36]} />
        <meshStandardMaterial color="#1a2540" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Camera gimbal */}
      <mesh position={[0, -0.14, 0.18]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#050810" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -0.14, 0.26]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1.2} />
      </mesh>
      {/* Status light */}
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.5} />
      </mesh>
      {/* Arms + rotors */}
      <Arm rotation={[0, Math.PI / 4, 0]} armColor={armColor} />
      <Arm rotation={[0, -Math.PI / 4, 0]} armColor={armColor} />
      <Arm rotation={[0, (3 * Math.PI) / 4, 0]} armColor={armColor} />
      <Arm rotation={[0, -(3 * Math.PI) / 4, 0]} armColor={armColor} />
      {/* Legs */}
      {[[-0.2, -0.2, -0.2], [0.2, -0.2, -0.2], [-0.2, -0.2, 0.2], [0.2, -0.2, 0.2]].map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.015, 0.015, 0.18, 6]} />
          <meshStandardMaterial color="#1a2540" />
        </mesh>
      ))}
    </group>
  )
}
