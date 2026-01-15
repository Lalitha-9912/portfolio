'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Preload } from '@react-three/drei'
import ContactScene from '@/components/canvas/scenes/ContactScene'
import Grain from '@/components/dom/Grain'

export default function ContactPage() {
    return (
        <main className="w-full h-screen overflow-hidden bg-[#f0f0f0]">
            <Grain />

            <div className="fixed inset-0 z-0">
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 45 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <Suspense fallback={null}>
                        <ContactScene />
                        <Preload all />
                    </Suspense>
                </Canvas>
            </div>

            {/* Minimal Background Label */}
            <div className="fixed bottom-12 left-12 z-10">
                <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-medium">
                    Secure Channel 01-A
                </span>
            </div>
        </main>
    )
}
