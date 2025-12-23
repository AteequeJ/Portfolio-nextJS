'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { useTheme } from '@/contexts/ThemeContext'
import styles from './FloatingModel.module.css'

function FloatingSphere() {
    const meshRef = useRef<THREE.Mesh>(null)
    const [hovered, setHovered] = useState(false)
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2
            meshRef.current.rotation.y += 0.005
        }
    })

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <Sphere
                ref={meshRef}
                args={[1, 64, 64]}
                scale={hovered ? 1.1 : 1}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <MeshDistortMaterial
                    color={isDark ? '#ffffff' : '#333333'}
                    attach="material"
                    distort={0.3}
                    speed={1.5}
                    roughness={0.1}
                    metalness={0.9}
                    transparent
                    opacity={0.8}
                />
            </Sphere>
        </Float>
    )
}

function WireframeSphere() {
    const meshRef = useRef<THREE.Mesh>(null)
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15
        }
    })

    return (
        <mesh ref={meshRef} scale={1.5}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
                color={isDark ? '#ffffff' : '#000000'}
                wireframe
                transparent
                opacity={isDark ? 0.2 : 0.15}
            />
        </mesh>
    )
}

export default function FloatingModel() {
    return (
        <div className={styles.container}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f0ff" />
                {/* <FloatingSphere /> */}
                <WireframeSphere />
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>
        </div>
    )
}
