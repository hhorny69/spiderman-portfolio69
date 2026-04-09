import styles from './Skills.module.css'

const skills = [
  { name: 'HTML', level: 80, icon: '🌐', color: '#e34f26' },
  { name: 'CSS', level: 75, icon: '🎨', color: '#264de4' },
  { name: 'JavaScript', level: 70, icon: '⚡', color: '#e8001c' },
  { name: 'React', level: 60, icon: '⚛️', color: '#0033cc' },
  { name: 'Next.js', level: 50, icon: '▲', color: '#000000' },
  { name: 'Git', level: 65, icon: '🔀', color: '#f05032' },
]

export default function Skills() {
  return (
    <section className={`web-bg ${styles.skills}`} id="skills">
      <h2 className="section-title">Мои <span>навыки</span></h2>
      <div className="divider" />

      <div className={styles.grid}>
        {skills.map(s => (
          <div key={s.name} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.icon}>{s.icon}</span>
              <span className={styles.skillName}>{s.name}</span>
              
            </div>
            <div className={styles.barBg}>
              <div
                className={styles.bar}
                style={{
                  width: `${s.level}%`,
                  background: s.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.webDecor}>🕸️</div>
    </section>
  )
}
