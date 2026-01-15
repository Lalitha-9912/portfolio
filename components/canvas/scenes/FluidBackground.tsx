'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber'
import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'

// Shader Implementation
const FluidMaterial = shaderMaterial(
    {
        uTime: 0,
        uMouse: new THREE.Vector2(0, 0),
        uResolution: new THREE.Vector2(0, 0),
        uColor1: new THREE.Color('#000000'), // Pure Black
        uColor2: new THREE.Color('#0a0a1a'), // Very Deep Blue
        uColor3: new THREE.Color('#202035'), // Muted Blue-Grey (Mist)
    },
    // Vertex Shader
    `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    // Fragment Shader
    `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    varying vec2 vUv;

    // Simplex noise / FBM functions
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                          0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                         -0.577350269189626,  // -1.0 + 2.0 * C.x
                          0.024390243902439); // 1.0 / 41.0
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i); // Avoid truncation effects in permutation
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
            + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    // FBM
    float fbm(vec2 st) {
        float value = 0.0;
        float amplitude = 0.5;
        float frequency = 0.0;
        for (int i = 0; i < 5; i++) {
            value += amplitude * snoise(st);
            st *= 2.0;
            amplitude *= 0.5;
        }
        return value;
    }

    // Domain Warping
    void main() {
        vec2 st = vUv;
        // Aspect ratio correction (assume square prop or cover)
        // For full screen, we might want to use gl_FragCoord if we want pixel perfect, 
        // but vUv is fine for abstract.

        // Mouse interaction
        vec2 mouse = uMouse * 0.1; // mild influence
        
        // Warping
        vec2 q = vec2(0.);
        q.x = fbm( st + 0.00*uTime + mouse);
        q.y = fbm( st + vec2(1.0));

        vec2 r = vec2(0.);
        r.x = fbm( st + 1.0*q + vec2(1.7,9.2)+ 0.15*uTime );
        r.y = fbm( st + 1.0*q + vec2(8.3,2.8)+ 0.126*uTime);

        float f = fbm(st + r + mouse);

        // Color Mixing
        // Mix dark base with purple based on warping
        vec3 color = mix(uColor1, uColor2, clamp((f*f)*4.0, 0.0, 1.0));
        
        // Add cyan highlights on edges of flow
        color = mix(color, uColor3, clamp(length(q), 0.0, 1.0));
        
        // Add intricate details
        color = mix(color, uColor3, clamp(length(r.x), 0.0, 1.0));

        // Final contrast/glow adjustments to match "Leia Vallante" style
        // We want deep blacks and bright glows.
        
        // Re-mapping for ethereal look
        float flow = f * f * f + 0.6 * f * f + 0.5 * f;
        
        vec3 finalColor = mix(uColor1, uColor2, flow);
        finalColor = mix(finalColor, uColor3, length(q) * length(r) * 1.5);
        
        gl_FragColor = vec4(finalColor, 1.0);
    }
  `
)

extend({ FluidMaterial })

function BackgroundPlane() {
    // @ts-ignore
    const material = useRef<THREE.ShaderMaterial>(null)
    const { viewport, mouse } = useThree()

    useFrame((state) => {
        if (material.current) {
            material.current.uniforms.uTime.value = state.clock.getElapsedTime() * 0.2 // Slow, graceful speed
            material.current.uniforms.uMouse.value.lerp(mouse, 0.05) // Smooth mouse follow
        }
    })

    return (
        <mesh scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1]} />
            {/* @ts-ignore */}
            <fluidMaterial ref={material} />
        </mesh>
    )
}

export default function FluidBackground() {
    return (
        <Canvas camera={{ position: [0, 0, 1], fov: 75 }} dpr={[1, 2]}>
            <BackgroundPlane />
        </Canvas>
    )
}
