import styles from './Footer.module.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3>Nimeshika Dilshani</h3>
                        <p>Technical Business Analyst</p>
                    </div>

                    <div className={styles.links}>
                        <a href="https://www.linkedin.com/in/nimeshika-dilshani-3b8239292" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                        <a href="mailto:nimeshika.edu@gmail.com">Email</a>
                        <a href="tel:+94743716644">Phone</a>
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottom}>
                    <p>&copy; {currentYear} Nimeshika Dilshani. All rights reserved.</p>
                    <p className={styles.tagline}>Built with Next.js & Passion ❤️</p>
                </div>
            </div>
        </footer>
    )
}
