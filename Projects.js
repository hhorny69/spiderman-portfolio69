import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section className={`web-bg ${styles.projects}`} id="projects">
      <h2 className="section-title">Мои <span>проекты</span></h2>
      <div className="divider" />

      <div className={styles.comingSoon}>
        <div className={styles.webIcon}>🕸️</div>
        <h3>Проекты в разработке</h3>
        <p>
          Пока проектов нет, но скоро будут!<br />
          Скоро здесь появятся мои первые работы.
        </p>
        <div className={styles.dots}>
          <span /><span /><span />
        </div>
      </div>
    </section>
  )
}
