'use client'

import { motion } from 'framer-motion'
import { SplitText, AnimatedText } from '@/components/ui/AnimatedText'
import styles from './Projects.module.css'
import Navigation from '@/components/ui/Navigation'
import CustomCursor from '@/components/ui/CustomCursor'
import Link from 'next/link'

const apps = [
    {
        id: 'fitness-pro',
        name: 'Fitness Pro',
        tagline: 'Transform Your Body',
        category: 'Health & Fitness',
        year: '2024',
        icon: '💪',
        color: '#FF6B6B',
        gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
        screenshots: [
            { id: 1, gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FFA07A 100%)' },
            { id: 2, gradient: 'linear-gradient(135deg, #FF8E53 0%, #FFA07A 50%, #FF7F50 100%)' },
            { id: 3, gradient: 'linear-gradient(135deg, #FFA07A 0%, #FF7F50 50%, #FF6347 100%)' }
        ]
    },
    {
        id: 'mindful',
        name: 'Mindful',
        tagline: 'Find Your Peace',
        category: 'Meditation & Wellness',
        year: '2024',
        icon: '🧘',
        color: '#4ECDC4',
        gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
        screenshots: [
            { id: 1, gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 50%, #3D9970 100%)' },
            { id: 2, gradient: 'linear-gradient(135deg, #44A08D 0%, #3D9970 50%, #2ECC71 100%)' },
            { id: 3, gradient: 'linear-gradient(135deg, #3D9970 0%, #2ECC71 50%, #27AE60 100%)' }
        ]
    },
    {
        id: 'taskmaster',
        name: 'TaskMaster',
        tagline: 'Get Things Done',
        category: 'Productivity',
        year: '2023',
        icon: '✓',
        color: '#667eea',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        screenshots: [
            { id: 1, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8e44ad 100%)' },
            { id: 2, gradient: 'linear-gradient(135deg, #764ba2 0%, #8e44ad 50%, #9b59b6 100%)' },
            { id: 3, gradient: 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 50%, #a569bd 100%)' }
        ]
    },
    {
        id: 'ecotrack',
        name: 'EcoTrack',
        tagline: 'Live Sustainably',
        category: 'Lifestyle',
        year: '2023',
        icon: '🌱',
        color: '#96CEB4',
        gradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 100%)',
        screenshots: [
            { id: 1, gradient: 'linear-gradient(135deg, #96CEB4 0%, #FFEAA7 50%, #DFE6E9 100%)' },
            { id: 2, gradient: 'linear-gradient(135deg, #FFEAA7 0%, #DFE6E9 50%, #B2BABB 100%)' },
            { id: 3, gradient: 'linear-gradient(135deg, #DFE6E9 0%, #B2BABB 50%, #95A5A6 100%)' }
        ]
    }
]

const websites = [
    {
        id: 'luxury-realestate',
        name: 'Luxury Real Estate',
        description: 'Premium property marketplace with virtual tours',
        category: 'E-Commerce',
        year: '2024',
        icon: '🏠',
        color: '#2C3E50',
        gradient: 'linear-gradient(135deg, #2C3E50 0%, #3498DB 100%)',
        banner: 'linear-gradient(135deg, #2C3E50 0%, #34495E 50%, #3498DB 100%)'
    },
    {
        id: 'creative-agency',
        name: 'Creative Agency',
        description: 'Award-winning digital design studio portfolio',
        category: 'Portfolio',
        year: '2024',
        icon: '🎨',
        color: '#FF6B6B',
        gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)',
        banner: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FFE66D 100%)'
    },
    {
        id: 'tech-blog',
        name: 'Tech Blog',
        description: 'Modern publishing platform for developers',
        category: 'Content',
        year: '2023',
        icon: '📝',
        color: '#667eea',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        banner: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8e44ad 100%)'
    },
    {
        id: 'ecommerce-store',
        name: 'E-Commerce Store',
        description: 'Full-featured online shopping experience',
        category: 'E-Commerce',
        year: '2023',
        icon: '🛍️',
        color: '#f5576c',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        banner: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #e74c3c 100%)'
    }
]

export default function ProjectsPage() {
    return (
        <>
            <CustomCursor />
            <Navigation />
            <main className={styles.container}>
                <div className={styles.header}>
                    <SplitText className={styles.title} delay={0}>
                        Projects
                    </SplitText>
                    <AnimatedText delay={0.3}>
                        <p className={styles.subtitle}>Selected Work</p>
                    </AnimatedText>
                </div>

                {/* Apps Section */}
                <section className={styles.section}>
                    <AnimatedText delay={0.4}>
                        <h2 className={styles.sectionLabel}>Mobile Applications</h2>
                    </AnimatedText>

                    <div className={styles.appsGrid}>
                        {apps.map((app, index) => (
                            <Link href={`/projects/${app.id}`} key={app.id}>
                                <motion.div
                                    className={styles.appCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                                >
                                    {/* Banner */}
                                    <div
                                        className={styles.appBanner}
                                        style={{ background: app.gradient }}
                                    >
                                        <div className={styles.bannerIcon}>{app.icon}</div>
                                    </div>

                                    {/* Content */}
                                    <div className={styles.appContent}>
                                        <div className={styles.appHeader}>
                                            <div
                                                className={styles.appIcon}
                                                style={{ backgroundColor: app.color }}
                                            >
                                                {app.icon}
                                            </div>
                                            <div className={styles.appInfo}>
                                                <h3 className={styles.appName}>{app.name}</h3>
                                                <p className={styles.appCategory}>{app.category}</p>
                                            </div>
                                        </div>

                                        <p className={styles.appTagline}>{app.tagline}</p>

                                        {/* Screenshots */}
                                        <div className={styles.screenshots}>
                                            {app.screenshots.map((screenshot) => (
                                                <div
                                                    key={screenshot.id}
                                                    className={styles.screenshot}
                                                    style={{ background: screenshot.gradient }}
                                                />
                                            ))}
                                        </div>

                                        <div className={styles.appMeta}>
                                            <span className={styles.metaItem}>{app.year}</span>
                                            <span className={styles.viewProject}>View Details →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Websites Section */}
                <section className={styles.section}>
                    <AnimatedText delay={0.6}>
                        <h2 className={styles.sectionLabel}>Web Development</h2>
                    </AnimatedText>

                    <div className={styles.websitesGrid}>
                        {websites.map((site, index) => (
                            <Link href={`/projects/${site.id}`} key={site.id}>
                                <motion.div
                                    className={styles.websiteCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.7 + (index * 0.1) }}
                                >
                                    {/* Banner */}
                                    <div
                                        className={styles.websiteBanner}
                                        style={{ background: site.banner }}
                                    >
                                        <div className={styles.bannerOverlay}>
                                            <span className={styles.bannerIcon}>{site.icon}</span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className={styles.websiteContent}>
                                        <div className={styles.websiteHeader}>
                                            <div
                                                className={styles.websiteIcon}
                                                style={{ backgroundColor: site.color }}
                                            >
                                                {site.icon}
                                            </div>
                                            <div className={styles.websiteInfo}>
                                                <h3 className={styles.websiteName}>{site.name}</h3>
                                                <p className={styles.websiteCategory}>{site.category}</p>
                                            </div>
                                        </div>

                                        <p className={styles.websiteDescription}>{site.description}</p>

                                        <div className={styles.websiteMeta}>
                                            <span className={styles.metaItem}>{site.year}</span>
                                            <span className={styles.viewProject}>View Details →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </>
    )
}
