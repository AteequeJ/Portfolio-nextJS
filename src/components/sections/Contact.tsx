'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import styles from './Contact.module.css'

export default function Contact() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.3 })
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('sending')

        try {
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                message: formData.message,
                to_name: 'Ateeque',
            }

            // 1. Send to you (Primary)
            const mainRes = await emailjs.send(
                'service_1p5wtv9',
                'template_jppnzpd',
                templateParams,
                'mSYTwJKLYphRZdzzy'
            )
            console.log('Main email sent:', mainRes.status, mainRes.text)

            // 2. Try sending confirmation (Optional)
            try {
                // Construct exhaustive parameters to ensure the template finds the address
                const confirmationParams = {
                    ...templateParams,
                    email: formData.email,
                    to_email: formData.email,
                    from_email: formData.email,
                    recipient: formData.email,
                    user_email: formData.email,
                    reply_to: formData.email
                }

                console.log('Attempting confirmation with params:', confirmationParams)

                const confRes = await emailjs.send(
                    'service_1p5wtv9',
                    'template_t77bvtl',
                    confirmationParams,
                    'mSYTwJKLYphRZdzzy'
                )
                console.log('Confirmation email success:', confRes.status, confRes.text)
            } catch (confError: any) {
                console.warn('Confirmation email failed details:', {
                    status: confError?.status,
                    text: confError?.text,
                    message: confError?.message
                })
            }

            setStatus('success')
            setFormData({ name: '', email: '', message: '' })
            setTimeout(() => setStatus('idle'), 5000)
        } catch (error) {
            console.error('Core Email error:', error)
            setStatus('error')
            setTimeout(() => setStatus('idle'), 5000)
        }
    }

    return (
        <section className={styles.section} ref={ref} id="contact">
            <div className={styles.container}>
                <motion.div
                    className={styles.grid}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.left}>
                        <motion.h2
                            className={styles.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Let's Work
                            <br />
                            Together
                        </motion.h2>

                        <motion.div
                            className={styles.info}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <div className={styles.infoItem}>
                                <div className={styles.infoLabel}>Email</div>
                                <a href="mailto:ateequejamadar@gmail.com" className={styles.infoValue}>
                                    ateequejamadar@gmail.com
                                </a>
                            </div>
                            <div className={styles.infoItem}>
                                <div className={styles.infoLabel}>Social</div>
                                <div className={styles.social}>
                                    <a href="https://www.linkedin.com/in/ateeque-jamadar-954a461b5/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>LinkedIn</a>
                                    <a href="https://github.com/AteequeJ" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>GitHub</a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.form
                        className={styles.form}
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <div className={styles.field}>
                            <label htmlFor="name" className={styles.label}>Name</label>
                            <input
                                id="name"
                                type="text"
                                className={styles.input}
                                placeholder="Your name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                disabled={status === 'sending'}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="email" className={styles.label}>Email</label>
                            <input
                                id="email"
                                type="email"
                                className={styles.input}
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                disabled={status === 'sending'}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="message" className={styles.label}>Message</label>
                            <textarea
                                id="message"
                                className={styles.textarea}
                                placeholder="Tell me about your project..."
                                rows={6}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                                disabled={status === 'sending'}
                            />
                        </div>

                        <button
                            type="submit"
                            className={styles.submit}
                            disabled={status === 'sending' || status === 'success'}
                        >
                            {status === 'idle' && 'Send Message'}
                            {status === 'sending' && 'Sending...'}
                            {status === 'success' && 'Message Sent!'}
                            {status === 'error' && 'Failed to Send'}
                            <span className={styles.arrow}>→</span>
                        </button>

                        {status === 'success' && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={styles.successMsg}
                            >
                                Thank you! I will get back to you soon.
                            </motion.p>
                        )}
                    </motion.form>
                </motion.div>

                <motion.footer
                    className={styles.footer}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <div className={styles.footerText}>© 2025 All rights reserved</div>
                    <div className={styles.footerText}>Designed & Developed with care</div>
                </motion.footer>
            </div>
        </section>
    )
}
