'use client'

import { motion } from 'framer-motion'
import styles from './Education.module.css'

export default function Education() {
    const education = [
        {
            degree: 'BSc. (Hons.) Management & Information Technology',
            specialization: 'Business System Engineering',
            institution: 'University of Kelaniya',
            period: '2023 - Present',
            status: 'In Progress',
            icon: '🎓',
        },
        {
            degree: 'Advanced Level - Physical Science',
            institution: 'H/Tangalle Balika Vidyalaya',
            period: '2021',
            result: 'ABB',
            icon: '📚',
        },
        {
            degree: 'Ordinary Level',
            institution: 'R/Embilipitiya President College',
            period: '2018',
            result: 'Passed',
            icon: '📖',
        },
    ]

    const activities = [
        'Project Co-Chair of Waste to Worth project in Leo club UOK (2025)',
        'Delegates coordinator of Ideathon in LED KLN UOK (2025)',
        'Member of Human society UOK (2024)',
        'Committee member of Industrial Management Science Student\'s Association (IMSSA, 2023)',
        'Member of Astronomy and Space Science Association (ASSA, Since 2023)',
    ]

    return (
        <section id="education" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Education</h2>

                    <div className={styles.educationGrid}>
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className={styles.eduCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                whileHover={{ y: -8 }}
                            >
                                <div className={styles.icon}>{edu.icon}</div>
                                <h3 className={styles.degree}>{edu.degree}</h3>
                                {edu.specialization && (
                                    <p className={styles.specialization}>{edu.specialization}</p>
                                )}
                                <p className={styles.institution}>{edu.institution}</p>
                                <div className={styles.footer}>
                                    <span className={styles.period}>{edu.period}</span>
                                    {edu.result && <span className={styles.result}>{edu.result}</span>}
                                    {edu.status && <span className={styles.status}>{edu.status}</span>}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className={styles.activitiesSection}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <h3 className={styles.activitiesTitle}>Extra-Curricular Activities</h3>
                        <div className={styles.activitiesList}>
                            {activities.map((activity, index) => (
                                <motion.div
                                    key={index}
                                    className={styles.activityItem}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                >
                                    <span className={styles.activityIcon}>✓</span>
                                    {activity}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
