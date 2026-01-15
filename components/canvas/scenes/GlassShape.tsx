import { MeshTransmissionMaterial, Float, Environment, Html } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useState } from 'react'
import * as THREE from 'three'
import { useLenis } from 'lenis/react'
import { FaPython, FaReact, FaNodeJs, FaHtml5, FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiJavascript, SiTensorflow, SiPytorch, SiOpenai } from 'react-icons/si'

const icons = [
    { component: SiJavascript, color: "#F7DF1E", pos: [0.8, 0.4, 0.4] },
    { component: FaPython, color: "#3776AB", pos: [-0.9, 0.7, -0.4] },
    { component: SiOpenai, color: "#000000", pos: [0.3, 1.0, 0.2] },
    { component: SiTensorflow, color: "#FF6F00", pos: [-0.6, -0.8, -0.3] },
    { component: SiPytorch, color: "#EE4C2C", pos: [0.8, -0.5, 0.5] },
    { component: FaReact, color: "#61DAFB", pos: [-0.7, 0.2, 0.8] },
    { component: FaNodeJs, color: "#339933", pos: [0.2, 0.9, -0.6] },
    { component: FaHtml5, color: "#E34F26", pos: [0.5, -0.7, -0.5] },
    { component: FaGithub, color: "#181717", pos: [-0.2, -0.9, 0.6] },
    { component: FaLinkedin, color: "#0A66C2", pos: [-0.8, -0.2, -0.6] },
]

function FloatingIcons() {
    const group = useRef<THREE.Group>(null)
    const lenis = useLenis()
    const [status, setStatus] = useState({ opacity: 1, radiusScale: 1 })

    useFrame(() => {
        if (!lenis) return

        const progress = lenis.scroll / window.innerHeight

        // --- 1. Opacity Logic ---
        let newOpacity = 0

        if (progress < 0.4) {
            newOpacity = 1 // Hero visible
        } else if (progress < 0.6) {
            newOpacity = 1 - (progress - 0.4) / 0.2 // Fading out quickly
        } else {
            newOpacity = 0 // Invisible elsewhere
        }

        // --- 2. Radius Logic (Keep at 1.0) ---
        let newRadiusScale = 1

        if (newOpacity !== status.opacity || newRadiusScale !== status.radiusScale) {
            setStatus({ opacity: newOpacity, radiusScale: newRadiusScale })
        }
    })

    return (
        <group ref={group}>
            {icons.map((item, i) => (
                <Float key={i} speed={2 + i * 0.1} rotationIntensity={0.5} floatIntensity={0.5}>
                    <group position={new THREE.Vector3(...item.pos).multiplyScalar(status.radiusScale)}>
                        <Html
                            transform
                            distanceFactor={1.4}
                            style={{
                                opacity: status.opacity,
                                transition: 'opacity 0.3s ease-out',
                                pointerEvents: status.opacity > 0.1 ? 'auto' : 'none',
                                display: status.opacity === 0 ? 'none' : 'block'
                            }}
                        >
                            {/* Glass Chip Styling */}
                            <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-xl shadow-2xl border border-white/50">
                                <item.component className="w-6 h-6 md:w-9 md:h-9" style={{ color: item.color }} />
                            </div>
                        </Html>
                    </group>
                </Float>
            ))}
        </group>
    )
}

export default function GlassShape() {
    const group = useRef<THREE.Group>(null)
    const mesh = useRef<THREE.Mesh>(null)
    const { viewport } = useThree()
    const [hovered, setHovered] = useState(false)

    // Smooth interaction values
    const hoverIntensity = useRef(0)
    const lenis = useLenis() // Define lenis here so it's available in useFrame scope

    // Create a high-detail geometry for smooth deformation
    const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 5), []) // Increased detail to 5

    // Store original positions for reference
    const originalPositions = useMemo(() => {
        return geometry.attributes.position.array.slice()
    }, [geometry])

    useFrame((state) => {
        if (!group.current || !mesh.current) return

        // Scroll Logic for Position
        if (lenis) {
            const progress = lenis.scroll / window.innerHeight
            let targetX = 0

            if (progress < 1.5) {
                const p = Math.min(1, Math.max(0, progress))
                targetX = p * 2.5
            } else {
                const p = Math.min(1, Math.max(0, (progress - 1.5)))
                targetX = 2.5 - (p * 5)
            }

            // Apply X position to PARENT group so icons follow bubble
            group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05)
        }

        // Smoothly interpolate hover intensity
        const targetIntensity = hovered ? 1 : 0
        hoverIntensity.current = THREE.MathUtils.lerp(hoverIntensity.current, targetIntensity, 0.1)

        // Base rotation + mouse interaction
        // When hovered, it rotates faster and follows mouse slightly
        const speed = 0.2 + hoverIntensity.current * 0.5
        mesh.current.rotation.x += speed * 0.01
        mesh.current.rotation.y += speed * 0.02

        // Gentle tilt towards mouse when hovered
        if (hovered) {
            const mouseX = state.pointer.x * viewport.width / 2
            const mouseY = state.pointer.y * viewport.height / 2
            mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouseY * 0.1, 0.1)
            mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, mouseX * 0.1, 0.1)
        }

        // Vertex Displacement
        const positions = mesh.current.geometry.attributes.position
        const count = positions.count
        const time = state.clock.elapsedTime

        // Amplitude increases when hovered
        const baseAmp = 0.2
        const hoverAmp = 0.3 // Extra wobble on hover
        const currentAmp = baseAmp + (hoverIntensity.current * hoverAmp)

        for (let i = 0; i < count; i++) {
            const x = originalPositions[i * 3]
            const y = originalPositions[i * 3 + 1]
            const z = originalPositions[i * 3 + 2]

            const displacement =
                Math.sin(x * 3 + time * 2) *
                Math.sin(y * 2 + time * 3) *
                Math.sin(z * 3 + time * 2) * currentAmp

            const scale = 1 + displacement

            positions.setXYZ(i, x * scale, y * scale, z * scale)
        }

        positions.needsUpdate = true
        mesh.current.geometry.computeVertexNormals()
    })

    const isMobile = viewport.width < 5
    const baseScale = isMobile ? viewport.width / 3 : viewport.width / 6

    return (
        <group scale={baseScale} ref={group}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                {/* Floating Icons Orbiting the Bubble */}
                <FloatingIcons />

                <mesh
                    ref={mesh}
                    geometry={geometry}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                >
                    <MeshTransmissionMaterial
                        backside
                        backsideThickness={viewport.width < 5 ? 0.5 : 1}
                        thickness={viewport.width < 5 ? 0.2 : 0.5}

                        // Glass/Transmission properites
                        transmission={1}
                        roughness={0}

                        // Dispersion 
                        chromaticAberration={viewport.width < 5 ? 0.2 : 1}
                        anisotropy={0.5}

                        // Fluid Distortion
                        distortion={0.6}
                        distortionScale={0.6}
                        temporalDistortion={0.15}

                        // Physical Gems properties
                        ior={1.5}
                        reflectivity={0.5}

                        // Clean Base - Remove milky white, let environment drive color
                        color="#ffffff"
                        background={new THREE.Color('#ffffff')}

                        // Soap Bubble Physics - OILY PRESET
                        // @ts-ignore
                        iridescence={1}
                        iridescenceIOR={1.4} // Higher IOR for more vivid colors
                        iridescenceThicknessRange={[200, 800]} // Visible light spectrum range
                        clearcoat={1}
                        clearcoatRoughness={0}
                    />
                </mesh>
            </Float>
            <Environment preset="warehouse" />
        </group>
    )
}
