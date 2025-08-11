"use client"
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, useGLTF } from '@react-three/drei'
import { Suspense } from 'react'

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

export default function ModelViewer({ url }: { url: string }) {
  if (!url) return null
  return (
    <div className="h-72 w-full overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 2.5], fov: 50 }} frameloop="demand">
        <ambientLight intensity={0.6} />
        <Suspense fallback={null}>
          <Model url={url} />
          <Environment preset="city" />
          <OrbitControls enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload('/models/placeholder.glb')