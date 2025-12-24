'use client'

import { motion } from 'framer-motion'
import styles from './Skills.module.css'

export default function Skills() {
    // 1️⃣ Business Analysis Skills (FIRST - Most Important)
    const businessSkills = [
        { name: 'Requirements Gathering', icon: '📋' },
        { name: 'BRD/URS Creation', icon: '📄' },
        { name: 'Process Mapping', icon: '🗺️' },
        { name: 'UAT Testing', icon: '✅' },
        { name: 'Stakeholder Management', icon: '👥' },
        { name: 'Agile/Scrum', icon: '🔄' },
        { name: 'User Stories', icon: '📖' },
        { name: 'Wireframing', icon: '✏️' },
    ]

    // 2️⃣ Data & Tools (SECOND - Supporting BA Work)
    const dataTools = [
        { name: 'Power BI', icon: '📊' },
        { name: 'Tableau', icon: '📈' },
        { name: 'SQL (MySQL)', icon: '🗄️' },
        { name: 'R Programming', icon: '📉' },
        { name: 'Jira', icon: '🎯' },
        { name: 'Confluence', icon: '📝' },
        { name: 'Figma', icon: '🎨' },
        { name: 'Git', icon: '🔀' },
        { name: 'Postman', icon: '🚀' },
    ]

    // 3️⃣ Technical Skills (THIRD - Supporting/Development Background)
    const technicalSkills = [
        { name: 'HTML/CSS', icon: '💻' },
        { name: 'JavaScript', icon: '⚡' },
        { name: 'React', icon: '⚛️' },
        { name: 'Node.js', icon: '🟢' },
        { name: 'PHP', icon: '🔧' },
        { name: 'C++', icon: '⚙️' },
        { name: 'Dart/Flutter', icon: '📱' },
    ]

    const softSkills = [
        { icon: '🧠', name: 'Analytical Thinking', description: 'Problem-solving with data-driven insights' },
        { icon: '💬', name: 'Communication', description: 'Clear reporting and stakeholder engagement' },
        { icon: '⚙️', name: 'Process Optimization', description: 'Streamlining workflows for efficiency' },
        { icon: '🔍', name: 'Research & Analysis', description: 'Quantitative methods and data mining' },
        { icon: '👥', name: 'Team Leadership', description: 'Collaborative project management' },
        { icon: '📊', name: 'Data-Driven Decisions', description: 'Strategic insights from analytics' },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
            },
        },
    }

    return (
        <section id="skills" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Skills & Expertise</h2>

                    <div className={styles.skillsContainer}>
                        {/* 1️⃣ Business Analysis Skills - MOST IMPORTANT */}
                        <motion.div
                            className={styles.section}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <h3 className={styles.sectionTitle}>
                                Business Analysis Skills
                            </h3>
                            <motion.div
                                className={styles.skillsGrid}
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {businessSkills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className={styles.skillTag}
                                        variants={itemVariants}
                                        whileHover={{
                                            scale: 1.05,
                                            transition: { duration: 0.2 }
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className={styles.skillName}>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* 2️⃣ Data & Tools - Supporting BA Work */}
                        <motion.div
                            className={styles.section}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            <h3 className={styles.sectionTitle}>
                                Data Analysis & Tools
                            </h3>
                            <motion.div
                                className={styles.skillsGrid}
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {dataTools.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className={styles.skillTag}
                                        variants={itemVariants}
                                        whileHover={{
                                            scale: 1.05,
                                            transition: { duration: 0.2 }
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className={styles.skillName}>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* 3️⃣ Technical Skills - Supporting/Development Background */}
                        <motion.div
                            className={styles.section}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <h3 className={styles.sectionTitle}>
                                Technical Skills
                            </h3>
                            <motion.div
                                className={styles.skillsGrid}
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {technicalSkills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className={styles.skillTag}
                                        variants={itemVariants}
                                        whileHover={{
                                            scale: 1.05,
                                            transition: { duration: 0.2 }
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className={styles.skillName}>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Soft Skills */}
                        <motion.div
                            className={styles.section}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                        >
                            <h3 className={styles.sectionTitle}>
                                Soft Skills
                            </h3>
                            <div className={styles.softGrid}>
                                {softSkills.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className={styles.softSkillCard}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        whileHover={{
                                            y: -8,
                                            boxShadow: '0 12px 32px rgba(34, 34, 34, 0.15)',
                                            transition: { duration: 0.3 }
                                        }}
                                    >
                                        <div className={styles.softSkillIcon}>
                                            {skill.icon}
                                        </div>
                                        <h4 className={styles.softSkillName}>{skill.name}</h4>
                                        <p className={styles.softSkillDesc}>{skill.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
