'use client'

import { motion } from 'framer-motion'
import styles from './Contact.module.css'

export default function Contact() {
    const contactMethods = [
        {
            icon: '📧',
            title: 'Email',
            value: 'nimeshika.edu@gmail.com',
            link: 'mailto:nimeshika.edu@gmail.com',
        },
        {
            icon: '📱',
            title: 'Phone',
            value: '+94 74 371 6644',
            link: 'tel:+94743716644',
        },
        {
            icon: '💼',
            title: 'LinkedIn',
            value: 'Connect with me',
            link: 'https://www.linkedin.com/in/nimeshika-dilshani-3b8239292',
        },
    ]

    return (
        <section id="contact" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Get In Touch</h2>

                    <div className={styles.content}>
                        <motion.div
                            className={styles.info}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <h3>Let's Work Together</h3>
                            <p>
                                I'm currently seeking opportunities as a <strong>Technical Business Analyst</strong>.
                                If you're looking for someone who can bridge the gap between business needs and technical
                                solutions, I'd love to hear from you!
                            </p>
                            <p>
                                Whether you have a project in mind, want to discuss opportunities, or just want to
                                connect, feel free to reach out through any of the channels below.
                            </p>

                            <div className={styles.location}>
                                <span className={styles.locationIcon}>📍</span>
                                <div>
                                    <p className={styles.locationLabel}>Location</p>
                                    <p className={styles.locationValue}>No: 19, Treasure Trove, Dikwella Road<br />Beliaththa, Sri Lanka</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.contactMethods}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            {contactMethods.map((method, index) => (
                                <motion.a
                                    key={index}
                                    href={method.link}
                                    target={method.link.startsWith('http') ? '_blank' : undefined}
                                    rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className={styles.contactCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.5 }}
                                    whileHover={{ y: -8, boxShadow: '0 12px 48px rgba(139, 92, 246, 0.3)' }}
                                >
                                    <div className={styles.cardIcon}>{method.icon}</div>
                                    <h4 className={styles.cardTitle}>{method.title}</h4>
                                    <p className={styles.cardValue}>{method.value}</p>
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        className={styles.cta}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                    >
                        <h3>Ready to make an impact together?</h3>
                        <a href="mailto:nimeshika.edu@gmail.com" className="btn btn-primary">
                            Send me an email
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
