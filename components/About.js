'use client'

import { motion } from 'framer-motion'
import styles from './About.module.css'

export default function About() {
    const contactInfo = [
        { icon: '📧', label: 'Email', value: 'nimeshika.edu@gmail.com' },
        { icon: '📱', label: 'Phone', value: '0743716644' },
        { icon: '📍', label: 'Location', value: 'Beliaththa, Sri Lanka' },
        { icon: '💼', label: 'LinkedIn', value: 'nimeshika-dilshani', link: 'https://www.linkedin.com/in/nimeshika-dilshani-3b8239292' },
    ]

    return (
        <section id="about" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">About Me</h2>

                    <div className={styles.content}>
                        <motion.div
                            className={styles.profile}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <div className={styles.imageContainer}>
                                <div className={styles.gradientBorder}>
                                    <div className={styles.profileImage}>
                                        <img src="/profile.jpg" alt="Nimeshika Dilshani" />
                                    </div>
                                </div>
                            </div>

                            <div className={styles.info}>
                                <h3>Technical Business Analyst</h3>
                                <p className={styles.degree}>BSc. (Hons.) Management & Information Technology</p>
                                <p className={styles.specialization}>Specialized in Business System Engineering</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.description}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <p>
                                Technical Business Analyst with hands-on experience in <strong>requirement gathering</strong>,
                                <strong> BRD/URS creation</strong>, <strong>process mapping</strong>, <strong>UAT testing</strong>,
                                and <strong>cross-functional collaboration</strong>.
                            </p>
                            <p>
                                Skilled in converting business needs into technical specifications and improving product
                                efficiency through data-driven insights. Seeking a Business Analyst position to contribute
                                analytical and problem-solving capabilities.
                            </p>

                            <div className={styles.highlights}>
                                <div className={styles.highlight}>
                                    <span className={styles.highlightIcon}>🎯</span>
                                    <span>Requirements Analysis & Documentation</span>
                                </div>
                                <div className={styles.highlight}>
                                    <span className={styles.highlightIcon}>📊</span>
                                    <span>Data-Driven Decision Making</span>
                                </div>
                                <div className={styles.highlight}>
                                    <span className={styles.highlightIcon}>🔄</span>
                                    <span>Process Optimization</span>
                                </div>
                                <div className={styles.highlight}>
                                    <span className={styles.highlightIcon}>👥</span>
                                    <span>Stakeholder Management</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        className={styles.contactGrid}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                    >
                        {contactInfo.map((item, index) => (
                            <motion.div
                                key={index}
                                className={styles.contactCard}
                                whileHover={{ y: -5, boxShadow: '0 8px 32px rgba(139, 92, 246, 0.2)' }}
                            >
                                <span className={styles.contactIcon}>{item.icon}</span>
                                <div className={styles.contactDetails}>
                                    <p className={styles.contactLabel}>{item.label}</p>
                                    {item.link ? (
                                        <a href={item.link} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                                            {item.value}
                                        </a>
                                    ) : (
                                        <p className={styles.contactValue}>{item.value}</p>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
