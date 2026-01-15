'use client'

import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

export default function IntroScene() {
    return (
        <group>
            {/* Ambient floating particles - Slowed down */}
            <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.2}>
                <Sparkles
                    count={200}
                    scale={10}
                    size={2}
                    speed={0.1}
                    opacity={0.5}
                    color="#4facfe" // Cyan-ish
                />
                <Sparkles
                    count={100}
                    scale={15}
                    size={4}
                    speed={0.1}
                    opacity={0.2}
                    color="#ffffff"
                />
            </Float>

            {/* Subtle grid or fog can be added globally in Experience */}
        </group>
    )
}
