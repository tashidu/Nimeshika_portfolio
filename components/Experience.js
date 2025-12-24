'use client'

import { motion } from 'framer-motion'
import styles from './Experience.module.css'

export default function Experience() {
    const experiences = [
        {
            company: 'CrowdSnapAI ResearchTech',
            role: 'Technical Business Analyst Intern',
            period: 'Present',
            location: 'Remote',
            responsibilities: [
                'Led requirement gathering sessions with multiple clients, documenting business needs and converting them into clear functional and technical specifications',
                'Created detailed BRDs, URS, process flows, and feature briefs to guide product and engineering teams',
                'Conducted in-depth business analysis to identify gaps, propose solutions, and ensure alignment between client expectations and product capabilities',
                'Performed end-to-end software testing before client delivery, identifying defects and ensuring product readiness',
                'Collaborated closely with developers, QA, product managers, and research teams to refine user stories and resolve issues',
                'Managed client communication throughout the project lifecycle, providing updates and gathering feedback',
                'Analyzed product and user data to uncover insights that informed feature improvements',
                'Created process maps, workflow diagrams, and documentation to support internal teams',
            ],
        },
    ]

    return (
        <section id="experience" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Professional Experience</h2>

                    <div className={styles.timeline}>
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className={styles.timelineItem}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                            >
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <div className={styles.header}>
                                        <div>
                                            <h3 className={styles.role}>{exp.role}</h3>
                                            <h4 className={styles.company}>{exp.company}</h4>
                                        </div>
                                        <div className={styles.meta}>
                                            <span className={styles.period}>{exp.period}</span>
                                            <span className={styles.location}>{exp.location}</span>
                                        </div>
                                    </div>

                                    <ul className={styles.responsibilities}>
                                        {exp.responsibilities.map((resp, idx) => (
                                            <motion.li
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1, duration: 0.4 }}
                                            >
                                                <span className={styles.bullet}>▹</span>
                                                {resp}
                                            </motion.li>
                                        ))}
                                    </ul>

                                    <div className={styles.skills}>
                                        {['Requirements Gathering', 'BRD/URS', 'UAT Testing', 'Stakeholder Management', 'Data Analysis'].map((skill, idx) => (
                                            <span key={idx} className={styles.skillTag}>{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
