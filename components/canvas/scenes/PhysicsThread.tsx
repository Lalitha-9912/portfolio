'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CatmullRomCurve3, Vector3 } from 'three'

// Constants for simulation
const SEGMENTS = 50
const LENGTH = 15
const GRAVITY = new Vector3(0, -2, 0)
const DAMPING = 0.95
const CONSTRAINT_ITERATIONS = 5

function Thread() {
    const { viewport, mouse } = useThree()
    const ref = useRef<THREE.Mesh>(null)

    // Physics State
    // Points: Current positions
    // PrevPoints: Previous positions (for Verlet integration)
    const points = useMemo(() => {
        const arr = []
        for (let i = 0; i < SEGMENTS; i++) {
            const x = (i / SEGMENTS) * LENGTH - (LENGTH / 2)
            arr.push(new Vector3(x, Math.sin(x) * 2, 0))
        }
        return arr
    }, [])

    const prevPoints = useMemo(() => points.map(p => p.clone()), [points])

    // Curve for rendering
    const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points])

    // Mouse Interaction
    const mousePos = useRef(new Vector3(0, 0, 0))

    useFrame((state, delta) => {
        // Update mouse position in 3D space (projected to z=0 for simplicity)
        mousePos.current.set((mouse.x * viewport.width) / 2, (mouse.y * viewport.height) / 2, 0)

        // 1. Verlet Integration
        for (let i = 0; i < SEGMENTS; i++) {
            const p = points[i]
            const pp = prevPoints[i]

            // Calculate velocity
            const vx = (p.x - pp.x) * DAMPING
            const vy = (p.y - pp.y) * DAMPING
            const vz = (p.z - pp.z) * DAMPING

            // Copy current to prev
            pp.copy(p)

            // Apply forces
            // Mouse Repulsion (Interaction)
            const distToMouse = p.distanceTo(mousePos.current)
            const repulsionRadius = 4
            if (distToMouse < repulsionRadius) {
                const force = new Vector3().subVectors(p, mousePos.current).normalize().multiplyScalar(0.2)
                p.add(force)
            }

            // Gravity (very subtle float)
            // p.addScaledVector(GRAVITY, delta * delta) 
            // Actually let's make it float around center

            // Apply New Position
            p.x += vx
            p.y += vy
            p.z += vz

            // Gentle Sine Wave Float
            p.y += Math.sin(state.clock.elapsedTime + i * 0.1) * 0.002
        }

        // 2. Constraints (Distance constraints between points)
        const segmentLength = LENGTH / SEGMENTS
        for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
            // Pin endpoints (optional, let's keep it floating free but controlled)
            // Or maybe pin the first and last point loosely?

            for (let i = 0; i < SEGMENTS - 1; i++) {
                const p1 = points[i]
                const p2 = points[i + 1]

                const dist = p1.distanceTo(p2)
                const diff = dist - segmentLength
                const percent = diff / dist / 2

                const offset = new Vector3().subVectors(p2, p1).multiplyScalar(percent)

                p1.add(offset)
                p2.sub(offset)
            }
        }

        // 3. Update Geometry
        if (ref.current) {
            curve.points = points
            // @ts-ignore
            ref.current.geometry.setFromPoints(curve.getPoints(SEGMENTS * 5))
        }
    })

    return (
        <mesh ref={ref}>
            <tubeGeometry args={[curve, SEGMENTS * 5, 0.04, 8, false]} />
            <meshStandardMaterial
                color="#00FFFF"
                emissive="#0088AA"
                emissiveIntensity={2}
                roughness={0.1}
                metalness={1}
            />
        </mesh>
    )
}

export default function PhysicsThreadScene() {
    return (
        <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
            <color attach="background" args={['#000000']} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Thread />
        </Canvas>
    )
}
