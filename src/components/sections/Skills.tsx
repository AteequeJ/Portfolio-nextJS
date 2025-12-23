'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedText, SplitText } from '@/components/ui/AnimatedText'
import styles from './Skills.module.css'

const skills = [
    {
        category: 'Mobile Development',
        technologies: [
            { name: 'Flutter', icon: '🦋' },
            { name: 'Dart', icon: '🎯' },
            { name: 'BLoC & Provider', icon: '🏗️' },
            { name: 'Riverpod', icon: '💧' },
            { name: 'Clean Architecture', icon: '🏛️' },
            { name: 'Animations', icon: '🎬' }
        ]
    },
    {
        category: 'Backend & Databases',
        technologies: [
            { name: 'Django & DRF', icon: '🐍' },
            { name: 'Laravel (PHP)', icon: '🐘' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'MySQL', icon: '🐬' },
            { name: 'MongoDB', icon: '🍃' },
            { name: 'REST APIs', icon: '🌐' }
        ]
    },
    {
        category: 'Tools & DevOps',
        technologies: [
            { name: 'Firebase', icon: '🔥' },
            { name: 'AWS', icon: '☁️' },
            { name: 'Git & GitHub', icon: '📦' },
            { name: 'CI/CD Basics', icon: '🔄' },
            { name: 'Hostinger', icon: '🏠' }
        ]
    },
    {
        category: 'Languages',
        technologies: [
            { name: 'Dart', icon: '🎯' },
            { name: 'Python', icon: '🐍' },
            { name: 'PHP', icon: '🐘' },
            { name: 'Java', icon: '☕' },
            { name: 'SQL', icon: '📊' }
        ]
    }
]

export default function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.2 })

    return (
        <section className={styles.section} ref={ref} id="skills">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.left}>
                        <SplitText className={styles.title} delay={0}>
                            Skills
                        </SplitText>
                    </div>

                    <div className={styles.right}>
                        {skills.map((skillGroup, groupIndex) => (
                            <AnimatedText key={skillGroup.category} delay={0.3 + groupIndex * 0.1}>
                                <div className={styles.skillGroup}>
                                    <h3 className={styles.categoryTitle}>{skillGroup.category}</h3>
                                    <div className={styles.techList}>
                                        {skillGroup.technologies.map((tech, techIndex) => (
                                            <motion.div
                                                key={tech.name}
                                                className={styles.techItem}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                                transition={{
                                                    duration: 0.4,
                                                    delay: 0.4 + groupIndex * 0.1 + techIndex * 0.05
                                                }}
                                            >
                                                <span className={styles.techIcon}>{tech.icon}</span>
                                                <span className={styles.techName}>{tech.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedText>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
