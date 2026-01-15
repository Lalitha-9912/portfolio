'use client'

import { useRef, useState, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float, Html, Environment } from '@react-three/drei'
import * as THREE from 'three'
import ContactForm from '@/components/dom/ContactForm'

function BigGlassBubble() {
    const mesh = useRef<THREE.Mesh>(null)
    const { viewport } = useThree()

    // Optimized geometry for smoothness
    const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.5, 40), [])
    const originalPositions = useMemo(() => geometry.attributes.position.array.slice(), [geometry])

    useFrame((state) => {
        if (!mesh.current) return

        const time = state.clock.elapsedTime
        const positions = mesh.current.geometry.attributes.position

        // Ultra-smooth, fluid ripples
        for (let i = 0; i < positions.count; i++) {
            const x = originalPositions[i * 3]
            const y = originalPositions[i * 3 + 1]
            const z = originalPositions[i * 3 + 2]

            // Refined smooth wave math
            const noise = (
                Math.sin(x * 1.2 + time * 0.5) *
                Math.cos(y * 1.5 + time * 0.4) *
                Math.sin(z * 1.1 + time * 0.6)
            ) * 0.2

            const s = 1 + noise
            positions.setXYZ(i, x * s, y * s, z * s)
        }

        positions.needsUpdate = true
        mesh.current.geometry.computeVertexNormals()
    })

    const isMobile = viewport.width < 5
    const baseScale = isMobile ? Math.min(viewport.width, viewport.height) / 2.5 : Math.max(viewport.width, viewport.height) / 5

    return (
        <group scale={baseScale}>
            <mesh ref={mesh} geometry={geometry}>
                <MeshTransmissionMaterial
                    backside={false}
                    thickness={0.5}
                    transmission={0.95}
                    roughness={0.05}
                    chromaticAberration={0.05}
                    anisotropy={0.1}
                    distortion={0}
                    distortionScale={0}
                    temporalDistortion={0}
                    ior={1.2}
                    reflectivity={0.4}
                    color="#ffffff"
                    // @ts-ignore
                    iridescence={0.8}
                    iridescenceIOR={1.3}
                    iridescenceThicknessRange={[100, 800]}
                />
            </mesh>

            {/* Stationary Form */}
            <Html
                center
                transform={false}
                position={[0, 0, 0]}
                style={{
                    pointerEvents: 'auto'
                }}
            >
                <div className="bg-white/40 backdrop-blur-2xl rounded-[30px] border border-white/50 shadow-2xl overflow-hidden">
                    <ContactForm />
                </div>
            </Html>
        </group>
    )
}

export default function ContactScene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <BigGlassBubble />
            <Environment preset="studio" />
        </>
    )
}
