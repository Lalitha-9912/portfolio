'use client'

import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { Suspense } from 'react'
import Experience from './Experience'

export default function Scene() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 2]} // Optimize pixel ratio
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <Experience />
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    )
}
