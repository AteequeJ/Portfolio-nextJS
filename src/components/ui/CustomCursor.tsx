'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './Cursor.module.css'

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null)
    const [isHovering, setIsHovering] = useState(false)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (cursorRef.current) {
                // Direct cursor movement - no trailing effect
                cursorRef.current.style.left = `${e.clientX}px`
                cursorRef.current.style.top = `${e.clientY}px`
            }

            const target = e.target as HTMLElement
            const isInteractive = target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.closest('nav')
            setIsHovering(!!isInteractive)
        }

        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    return (
        <div
            ref={cursorRef}
            className={`${styles.cursor} ${isHovering ? styles.hover : ''}`}
        />
    )
}
