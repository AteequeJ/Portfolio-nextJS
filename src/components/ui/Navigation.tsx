'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'
import styles from './Navigation.module.css'
import { useState, useEffect } from 'react'

export default function Navigation() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return <NavigationInner />
}

function NavigationInner() {
    const { theme, toggleTheme } = useTheme()
    const [time, setTime] = useState('')

    useEffect(() => {
        const updateTime = () => {
            const now = new Date()
            setTime(now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }))
        }
        updateTime()
        const interval = setInterval(updateTime, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <motion.nav
            className={styles.nav}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
            <div className={styles.container}>
                <div className={styles.left}>
                    <a href="#" className={styles.logo}>
                        Portfolio
                    </a>
                </div>

                <div className={styles.center}>
                    <a href="#work" className={styles.link}>Work</a>
                    <a href="#about" className={styles.link}>About</a>
                    <a href="#experience" className={styles.link}>Experience</a>
                    <a href="#skills" className={styles.link}>Skills</a>
                    <a href="#contact" className={styles.link}>Contact</a>
                </div>

                <div className={styles.right}>
                    <span className={styles.time}>{time}</span>
                    <button
                        onClick={toggleTheme}
                        className={styles.themeToggle}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? '☀' : '☾'}
                    </button>
                </div>
            </div>
        </motion.nav>
    )
}
