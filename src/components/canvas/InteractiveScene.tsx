'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Environment, PerspectiveCamera } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { useTheme } from '@/contexts/ThemeContext'

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null)
    const [hovered, setHovered] = useState(false)
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const color = isDark ? '#00f0ff' : '#0891b2'

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3

            // Mouse interaction
            const x = state.mouse.x * 0.5
            const y = state.mouse.y * 0.5
            meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x, 0.1)
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, y, 0.1)
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere
                ref={meshRef}
                args={[1, 100, 100]}
                scale={hovered ? 2.2 : 2}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <MeshDistortMaterial
                    color={color}
                    attach="material"
                    distort={0.5}
                    speed={2}
                    roughness={0.1}
                    metalness={0.9}
                    emissive={color}
                    emissiveIntensity={0.3}
                />
            </Sphere>
        </Float>
    )
}

function ParticleField() {
    const pointsRef = useRef<THREE.Points>(null)
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const color = isDark ? '#00f0ff' : '#0891b2'

    const particlesCount = 1000
    const positions = new Float32Array(particlesCount * 3)

    for (let i = 0; i < particlesCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 10
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particlesCount}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color={color}
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    )
}

export default function InteractiveScene() {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a855f7" />
                {/* <AnimatedSphere /> */}
                <ParticleField />
                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
