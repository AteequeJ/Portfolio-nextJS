'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedText, SplitText } from '@/components/ui/AnimatedText'
import styles from './Projects.module.css'

const projects = [
    {
        id: 1,
        title: 'Taxi Booking Platform',
        category: 'Mobile & Backend',
        year: '2024',
        description: 'Flutter + Django based ride-hailing application with real-time updates, fare calculation, and driver matching.',
    },
    {
        id: 2,
        title: 'E-Commerce Platform',
        category: 'Full-Stack Web',
        year: '2024',
        description: 'React + Django application featuring a product catalog, secure checkout flow, and admin dashboard.',
    },
    {
        id: 3,
        title: 'Chat & Messaging App',
        category: 'Mobile Development',
        year: '2023',
        description: 'Flutter + Firebase one-to-one and group chat application with media sharing and push notifications.',
    },
    {
        id: 4,
        title: 'ATS Resume Analyzer',
        category: 'Python & AI',
        year: '2023',
        description: 'Python + Streamlit tool for resume keyword analysis and ATS readiness scoring.',
    },
]

export default function Projects() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.2 })

    return (
        <section className={styles.section} ref={ref} id="work">
            <div className={styles.container}>
                <div className={styles.header}>
                    <SplitText className={styles.title} delay={0}>
                        Selected Work
                    </SplitText>
                    <AnimatedText delay={0.3}>
                        <p className={styles.subtitle}>Recent projects</p>
                    </AnimatedText>
                </div>

                <div className={styles.projects}>
                    {projects.map((project, index) => (
                        <motion.a
                            key={project.id}
                            href="#"
                            className={styles.project}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                        >
                            <div className={styles.projectHeader}>
                                <span className={styles.projectNumber}>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className={styles.projectYear}>{project.year}</span>
                            </div>
                            <h3 className={styles.projectTitle}>{project.title}</h3>
                            <p className={styles.projectCategory}>{project.category}</p>
                            <p className={styles.projectDescription}>{project.description}</p>
                            <div className={styles.projectArrow}>→</div>
                        </motion.a>
                    ))}
                </div>

                <div className={styles.viewAll}>
                    <a href="/projects" className={styles.viewAllButton}>
                        View All Projects
                        <span className={styles.arrow}>→</span>
                    </a>
                </div>
            </div>
        </section>
    )
}
