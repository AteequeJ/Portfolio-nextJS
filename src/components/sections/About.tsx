'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedText, SplitText } from '@/components/ui/AnimatedText'
import styles from './About.module.css'

const skills = [
    'Flutter & Dart',
    'Django & Python',
    'Laravel & PHP',
    'Firebase & Cloud',
    'PostgreSQL & MySQL',
    'Clean Architecture',
]

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.3 })

    return (
        <section className={styles.section} ref={ref} id="about">
            <div className={styles.container}>
                <motion.div
                    className={styles.grid}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.left}>
                        <SplitText className={styles.title} delay={0.2}>
                            About
                        </SplitText>
                    </div>

                    <div className={styles.right}>
                        <AnimatedText delay={0.4}>
                            <p className={styles.description}>
                                I’m a Flutter & Full-Stack Software Engineer with 3+ years of experience building
                                scalable, high-performance mobile and web applications. I specialize in Flutter,
                                clean architecture, and backend integrations.
                            </p>
                        </AnimatedText>

                        <AnimatedText delay={0.5}>
                            <p className={styles.description}>
                                I have hands-on experience delivering production-ready apps for real-world business
                                use cases like taxi booking, healthcare, and e-commerce platforms. I enjoy solving
                                complex problems and turning ideas into reliable products.
                            </p>
                        </AnimatedText>

                        <AnimatedText delay={0.6}>
                            <div className={styles.skills}>
                                <div className={styles.skillsLabel}>Key Expertise</div>
                                <div className={styles.skillsList}>
                                    {skills.map((skill, index) => (
                                        <motion.div
                                            key={skill}
                                            className={styles.skill}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                                        >
                                            {skill}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedText>

                        <div className={styles.infoGrid}>
                            <AnimatedText delay={0.8}>
                                <div className={styles.infoBlock}>
                                    <div className={styles.infoLabel}>Education</div>
                                    <h4 className={styles.infoTitle}>B.E. in Computer Science</h4>
                                    <p className={styles.infoSub}>Jain College of Engineering & Technology (2018–2022)</p>
                                    <p className={styles.infoDetail}>CGPA: 7.1</p>
                                </div>
                            </AnimatedText>

                            <AnimatedText delay={0.9}>
                                <div className={styles.infoBlock}>
                                    <div className={styles.infoLabel}>Languages</div>
                                    <p className={styles.infoDetail}>
                                        English • Hindi • Kannada • Spanish (Beginner)
                                    </p>
                                </div>
                            </AnimatedText>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
