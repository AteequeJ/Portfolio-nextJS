'use client'

import { motion } from 'framer-motion'
import styles from './MusicToggle.module.css'

interface MusicToggleProps {
    isPlaying: boolean
    onToggle: () => void
}

export default function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
    return (
        <motion.button
            className={`${styles.toggle} ${isPlaying ? styles.playing : ''}`}
            onClick={onToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle music"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
        >
            {isPlaying ? (
                <>
                    <div className={styles.waves}>
                        <div className={styles.wave}></div>
                        <div className={styles.wave}></div>
                        <div className={styles.wave}></div>
                        <div className={styles.wave}></div>
                    </div>
                    <span className={styles.indicator}>Playing</span>
                </>
            ) : (
                <>
                    <div className={styles.icon}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M8 5v14l11-7z" fill="currentColor" />
                        </svg>
                    </div>
                    <span className={styles.indicator}>Play</span>
                </>
            )}
        </motion.button>
    )
}
