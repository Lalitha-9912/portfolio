'use client'

import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group } from 'three'
import { Environment, Stars } from '@react-three/drei'
import GlassShape from './scenes/GlassShape'
import SceneOrchestrator from './SceneOrchestrator'

export default function Experience() {
    return (
        <>
            <SceneOrchestrator />
            <ambientLight intensity={0.2} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            {/* Cinematic Environment */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <GlassShape />
        </>
    )
}
