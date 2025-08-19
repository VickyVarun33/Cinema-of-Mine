import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'

const PlanetCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <OrbitControls enableZoom enablePan={false} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />

      {/* Placeholder Sphere (Planet) */}
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#1e90ff" wireframe={false} />
      </mesh>
    </Canvas>
  )
}

export default PlanetCanvas
