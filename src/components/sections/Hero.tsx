'use client'

import { motion } from 'framer-motion'
import { SplitText, AnimatedText } from '@/components/ui/AnimatedText'
import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero} id="home">
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <AnimatedText delay={0.5}>
                        <div className={styles.label}>
                            Flutter & Full-Stack Software Engineer
                        </div>
                    </AnimatedText>

                    <SplitText
                        className={styles.title}
                        delay={0.7}
                    >
                        Ateeque Jamadar
                    </SplitText>

                    <AnimatedText delay={1.2}>
                        <p className={styles.description}>
                            Flutter & Full-Stack Developer crafting high-performance mobile and web applications
                            <br />
                            with clean architecture and scalable backend systems.
                        </p>
                    </AnimatedText>

                    <AnimatedText delay={1.4}>
                        <div className={styles.cta}>
                            <a href="#work" className={styles.button}>
                                View Work
                                <span className={styles.arrow}>→</span>
                            </a>
                        </div>
                    </AnimatedText>
                </motion.div>

                <motion.div
                    className={styles.footer}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.6 }}
                >
                    <div className={styles.footerItem}>
                        <span className={styles.footerLabel}>Location</span>
                        <span className={styles.footerValue}>Hubli, India</span>
                    </div>
                    <div className={styles.footerItem}>
                        <span className={styles.footerLabel}>Status</span>
                        <span className={styles.footerValue}>
                            <span className={styles.statusDot}></span>
                            Available for work
                        </span>
                    </div>
                    <div className={styles.footerItem}>
                        <span className={styles.footerLabel}>Scroll</span>
                        <span className={styles.footerValue}>↓</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
