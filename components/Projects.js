'use client'

import { motion } from 'framer-motion'
import styles from './Projects.module.css'

export default function Projects() {
    const projects = [
        {
            title: 'Client Web Development Project',
            period: '2025 - Present',
            description: 'Full-stack web application using React and Node.js with UI component design and seamless frontend-backend integration',
            tech: ['React', 'Node.js', 'JavaScript', 'REST API'],
            category: 'Web Development',
        },
        {
            title: 'Email Background Service',
            period: '2025',
            description: 'Automated email notification system for restaurant bookings using Node.js to alert customers about pending reservations',
            tech: ['Node.js', 'Email API', 'Automation'],
            category: 'Backend Development',
        },
        {
            title: 'Learning Management System (LMS)',
            period: '2025',
            description: 'Comprehensive web application for educational management with user authentication and course administration',
            tech: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
            category: 'Full Stack',
        },
        {
            title: 'Sales Performance Dashboard',
            period: '2025',
            description: 'Interactive analytics dashboard analyzing branded product sales data with visualizations for quick insights',
            tech: ['Power BI', 'Data Visualization', 'Analytics'],
            category: 'Data Analysis',
        },
        {
            title: 'Branded Product Sales Research',
            period: '2025',
            description: 'Data analysis project examining factors influencing sales including product variety, pricing, and brand loyalty',
            tech: ['R Programming', 'Statistical Analysis', 'Surveys'],
            category: 'Research',
        },
        {
            title: 'HELARASA Recipe App',
            period: '2024',
            description: 'Mobile application for recipe management featuring Google authentication, ratings, and image uploads',
            tech: ['Java', 'Firebase', 'Android'],
            category: 'Mobile Development',
        },
        {
            title: 'Boarding House Management System',
            period: '2023',
            description: 'Desktop application for managing room allocation, billing, and tenant information',
            tech: ['Java', 'SQL', 'Swing'],
            category: 'Desktop Application',
        },
        {
            title: 'C++ CLI Game',
            period: '2023',
            description: 'Text-based interactive game with optimized performance and engaging user experience',
            tech: ['C++', 'CLI', 'Game Logic'],
            category: 'Software Development',
        },
    ]

    return (
        <section id="projects" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Featured Projects</h2>

                    <div className={styles.projectsGrid}>
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className={styles.projectCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10 }}
                            >
                                <div className={styles.cardHeader}>
                                    <span className={styles.category}>{project.category}</span>
                                    <span className={styles.period}>{project.period}</span>
                                </div>

                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.description}>{project.description}</p>

                                <div className={styles.techStack}>
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} className={styles.techTag}>{tech}</span>
                                    ))}
                                </div>

                                <div className={styles.cardFooter}>
                                    <div className={styles.icon}>🚀</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
