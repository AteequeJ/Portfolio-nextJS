'use client'

import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Navigation from '@/components/ui/Navigation'
import CustomCursor from '@/components/ui/CustomCursor'
import Link from 'next/link'
import { SplitText } from '@/components/ui/AnimatedText'
import styles from './ProjectDetail.module.css'
import { projectsData } from './projectsData'

export default function ProjectDetail() {
    const params = useParams()
    const projectId = params?.id as string
    const project = projectsData[projectId]

    if (!project) {
        return (
            <>
                <Navigation />
                <CustomCursor />
                <div className={styles.container}>
                    <div className={styles.notFound}>
                        <h1>Project Not Found</h1>
                        <Link href="/projects">← Back to Projects</Link>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <CustomCursor />
            <Navigation />
            <main className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <Link href="/projects" className={styles.backButton}>
                        ← Back to Projects
                    </Link>
                    <div className={styles.heroContent}>
                        <div
                            className={styles.heroIcon}
                            style={{ backgroundColor: project.color }}
                        >
                            {project.icon}
                        </div>
                        <div>
                            <SplitText className={styles.heroTitle} delay={0}>
                                {project.name}
                            </SplitText>
                            <div className={styles.heroMeta}>
                                <span className={styles.metaItem}>{project.category}</span>
                                <span className={styles.metaItem}>{project.year}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.content}>
                    {/* Overview */}
                    <motion.section
                        className={styles.section}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className={styles.sectionLabel}>Overview</div>
                        <p className={styles.description}>{project.description}</p>
                    </motion.section>

                    {/* Screenshots */}
                    {project.screenshots && (
                        <motion.section
                            className={styles.section}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.35 }}
                        >
                            <div className={styles.sectionLabel}>Screenshots</div>
                            <div className={styles.screenshotsGrid}>
                                {project.screenshots.map((screenshot: any, index: number) => (
                                    <motion.div
                                        key={screenshot.id}
                                        className={styles.screenshotCard}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.4 + (index * 0.05) }}
                                    >
                                        <div
                                            className={styles.screenshotImage}
                                            style={{ background: screenshot.gradient }}
                                        />
                                        <p className={styles.screenshotLabel}>{screenshot.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Features */}
                    <motion.section
                        className={styles.section}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className={styles.sectionLabel}>Key Features</div>
                        <div className={styles.featuresGrid}>
                            {project.features.map((feature: string, index: number) => (
                                <motion.div
                                    key={index}
                                    className={styles.featureCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + (index * 0.05) }}
                                >
                                    <p>{feature}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Technologies */}
                    <motion.section
                        className={styles.section}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 }}
                    >
                        <div className={styles.sectionLabel}>Technologies</div>
                        <div className={styles.techGrid}>
                            {project.technologies.map((tech: any, index: number) => (
                                <motion.div
                                    key={tech.name}
                                    className={styles.techCard}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 + (index * 0.03) }}
                                >
                                    <span className={styles.techIcon}>{tech.icon}</span>
                                    <span className={styles.techName}>{tech.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* User Flow */}
                    <motion.section
                        className={styles.section}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        <div className={styles.sectionLabel}>User Flow</div>
                        <div className={styles.flowContainer}>
                            {project.userFlow.map((flow: any, index: number) => (
                                <motion.div
                                    key={index}
                                    className={styles.flowStep}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.0 + (index * 0.1) }}
                                >
                                    <div className={styles.flowMarker}>
                                        <div className={styles.flowNumber}>{index + 1}</div>
                                        <div className={styles.flowLine} />
                                    </div>
                                    <div className={styles.flowContent}>
                                        <h3>{flow.step}</h3>
                                        <p>{flow.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                </div>
            </main>
        </>
    )
}
