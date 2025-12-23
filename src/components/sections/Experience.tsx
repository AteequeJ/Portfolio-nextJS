'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedText, SplitText } from '@/components/ui/AnimatedText'
import styles from './Experience.module.css'

const experiences = [
    {
        year: 'Nov 2023 - Present',
        role: 'Full-Stack Developer',
        company: 'Crawlers Technologies',
        description: 'Leading development of cross-platform mobile apps and backend services. Focused on performance, clean architecture, and team leadership.',
        achievements: [
            'Developing high-performance Flutter apps with BLoC and Provider',
            'Building scalable backend services using Django & DRF',
            'Leading a team of 5 developers and delivering complex modules',
            'Implemented taxi-app features: ride scheduling and fare estimation',
            'Optimizing Agile workflows and code quality through reviews'
        ]
    },
    {
        year: 'Sep 2022 - Oct 2023',
        role: 'Software Developer',
        company: 'Anthropic Softwares',
        description: 'Built and deployed multiple Flutter applications from conception to production with modern UI/UX focus.',
        achievements: [
            'Deployed production-ready Flutter apps with responsive layouts',
            'Integrated Firebase services (Auth, Firestore, Notifications)',
            'Implemented payment gateways and third-party integrations',
            'Improved backend API performance using caching strategies',
            'Developed automated Python scripts for data validation'
        ]
    }
]

export default function Experience() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.2 })

    return (
        <section className={styles.section} ref={ref} id="experience">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.left}>
                        <SplitText className={styles.title} delay={0}>
                            Experience
                        </SplitText>
                    </div>

                    <div className={styles.right}>
                        <div className={styles.timeline}>
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    className={styles.timelineItem}
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                                >
                                    <div className={styles.timelineMarker}>
                                        <div className={styles.timelineDot} />
                                        {index < experiences.length - 1 && (
                                            <div className={styles.timelineLine} />
                                        )}
                                    </div>

                                    <div className={styles.timelineContent}>
                                        <div className={styles.timelineYear}>{exp.year}</div>
                                        <h3 className={styles.timelineRole}>{exp.role}</h3>
                                        <div className={styles.timelineCompany}>{exp.company}</div>
                                        <p className={styles.timelineDescription}>{exp.description}</p>
                                        <ul className={styles.achievementsList}>
                                            {exp.achievements.map((achievement, i) => (
                                                <li key={i} className={styles.achievement}>
                                                    {achievement}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
