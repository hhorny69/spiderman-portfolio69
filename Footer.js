import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>🕷️ SB</span>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Сабина Бадамшина. Сделано с любовью.
        </p>
        <p className={styles.stack}>Next.js · React · CSS</p>
      </div>
    </footer>
  )
}
