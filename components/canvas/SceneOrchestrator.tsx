'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useLenis } from 'lenis/react'
import { animate } from 'framer-motion'

export default function SceneOrchestrator() {
    const { camera } = useThree()
    const lenis = useLenis()
    const progress = useRef(0)

    // Sync scroll progress
    useFrame(() => {
        if (lenis) {
            // Calculate normalized scroll progress (0 to 1)
            // limit = document height - window height
            const limit = document.documentElement.scrollHeight - window.innerHeight
            const rawProgress = lenis.scroll / limit
            // Clamp between 0 and 1
            progress.current = Math.max(0, Math.min(1, rawProgress))
        }

        // SCENE LOGIC
        // Scene 1 (0.0 - 0.1): Static intro
        // Scene 2 (0.1 - 0.25): Move camera forward/right

        // Simple cinematic camera lerp
        // Intro Position: [0, 0, 5]
        // Scene 2 Target: [2, 0, 3]

        const p = progress.current

        if (p < 0.2) {
            // Intro phase
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 - (p * 5), 0.05)
            camera.position.x = THREE.MathUtils.lerp(camera.position.x, p * 2, 0.05)
        } else if (p < 0.4) {
            // Scene 2 phase: About
            // Move camera slightly
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4, 0.05)

            // Note: Camera movement is subtle. 
            // The GlassShape itself will handle its own movement via useFrame in its own component
            // based on scroll props if passed, but since we are simple here, 
            // we will actually modify the GlassShape position logic or View logic. 
            // For now, let's keep camera simple.
        }
    })

    return null
}
