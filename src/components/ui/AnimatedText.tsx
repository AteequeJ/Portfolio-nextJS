'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface AnimatedTextProps {
    children: React.ReactNode
    className?: string
    delay?: number
}

export function AnimatedText({ children, className = '', delay = 0 }: AnimatedTextProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{
                duration: 0.8,
                delay: delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
        >
            {children}
        </motion.div>
    )
}

interface SplitTextProps {
    children: string
    className?: string
    delay?: number
}

export function SplitText({ children, className = '', delay = 0 }: SplitTextProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const words = children.split(' ')

    return (
        <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    style={{ display: 'inline-block', marginRight: '0.25em' }}
                    initial={{ opacity: 0, y: 100 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
                    transition={{
                        duration: 0.6,
                        delay: delay + i * 0.05,
                        ease: [0.25, 0.1, 0.25, 1]
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </div>
    )
}

interface ParallaxTextProps {
    children: React.ReactNode
    className?: string
    speed?: number
}

export function ParallaxText({ children, className = '', speed = 0.5 }: ParallaxTextProps) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return
            const scrolled = window.scrollY
            const rect = ref.current.getBoundingClientRect()
            const elementTop = rect.top + scrolled

            if (scrolled > elementTop - window.innerHeight && scrolled < elementTop + rect.height) {
                const offset = (scrolled - (elementTop - window.innerHeight)) * speed
                ref.current.style.transform = `translateY(${offset}px)`
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [speed])

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    )
}
