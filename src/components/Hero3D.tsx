"use client"
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, MeshTransmissionMaterial, Float, Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense, useMemo } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'

function Garment() {
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.1, 1), [])
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <MeshTransmissionMaterial ior={1.2} thickness={0.6} chromaticAberration={0.04} anisotropicBlur={0.2} distortion={0.1} temporalDistortion={0.1} color="#7a2cff" />
      </mesh>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <div className="absolute inset-0 bg-neonGradient opacity-20" />
      <div className="absolute inset-0" aria-hidden>
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }} frameloop="demand">
          <Suspense fallback={null}>
            {/* Lights */}
            <ambientLight intensity={0.35} />
            <directionalLight position={[4, 6, 5]} intensity={1.2} castShadow />
            <pointLight position={[-4, -2, -3]} intensity={0.8} />
            <Stars radius={50} depth={30} count={4000} factor={4} fade speed={1} />
            {/* Garment placeholder */}
            <Garment />
            <Environment preset="city" />
            <EffectComposer>
              <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.2} />
            </EffectComposer>
            <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} />
          </Suspense>
        </Canvas>
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
        >
          <span className="inline-block bg-clip-text text-transparent bg-neonGradient">
            Flicking — Wear Your Vibe
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="mx-auto mt-6 max-w-2xl text-white/80"
        >
          Neon streetwear meets interactive 3D. Soft glows, bold silhouettes, high vibe.
        </motion.p>
        <motion.a
          href="#shop"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 inline-flex items-center justify-center rounded-full bg-neonPurple px-6 py-3 text-white shadow-neon"
        >
          Shop Now
        </motion.a>
      </div>
    </section>
  )
}