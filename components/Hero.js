'use client'

import { motion } from 'framer-motion'
import styles from './Hero.module.css'

export default function Hero() {
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Greeting Badge Removed */}

                    <motion.h1
                        className={styles.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        Hey, I'm <br />
                        <span className={styles.nameHighlight}>Nimeshika</span>
                    </motion.h1>

                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        Technical Business Analyst
                    </motion.h2>

                    <motion.p
                        className={styles.tagline}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                    >
                        Business Analyst with hands-on experience in requirements gathering,
                        BRD/URS documentation, process mapping, and UAT testing, bridging business
                        needs and technical solutions.
                    </motion.p>

                    {/* CTA Removed */}

                    <motion.div
                        className={styles.buttonGroup}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                            View My Work
                        </button>
                        <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
                            Contact Me
                        </button>
                    </motion.div>

                    <motion.div
                        className={styles.stats}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        <div className={styles.stat}>
                            <span className={styles.statNumber}>10+</span>
                            <span className={styles.statLabel}>Academic & Client Projects</span>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className={styles.imageSection}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <div className={styles.imageWrapper}>
                        <img
                            src="/profile.jpg"
                            alt="Nimeshika Dilshani - Technical Business Analyst"
                            className={styles.profilePhoto}
                        />
                    </div>
                </motion.div>
            </div>

            <div className={styles.scrollIndicator}>
                <p>Scroll down</p>
                <div className={styles.mouse}>
                    <div className={styles.wheel}></div>
                </div>
            </div>
        </section>
    )
}
