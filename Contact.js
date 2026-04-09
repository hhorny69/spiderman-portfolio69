import styles from './Contact.module.css'

const contacts = [
  {
    label: 'Email',
    value: 'maskarova.sabina@bk.ru',
    href: 'mailto:maskarova.sabina@bk.ru',
    icon: '📧',
    color: '#ffe600',
  },
  {
    label: 'ВКонтакте',
    value: '@hornyzxqwk',
    href: 'https://vk.com/hornyzxqwk',
    icon: '💬',
    color: '#4c75a3',
  },
]

export default function Contact() {
  return (
    <section className={`web-bg ${styles.contact}`} id="contact">
      <h2 className="section-title">Свяжитесь <span>со мной</span></h2>
      <div className="divider" />

      <p className={styles.subtitle}>
        Открыто для сотрудничества и новых знакомств в сфере разработки.
      </p>

      <div className={styles.cards}>
        {contacts.map(c => (
          <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={styles.card}>
            <div className={styles.cardIcon} style={{ '--accent': c.color }}>{c.icon}</div>
            <div>
              <div className={styles.cardLabel}>{c.label}</div>
              <div className={styles.cardValue}>{c.value}</div>
            </div>
            <span className={styles.arrow}>→</span>
          </a>
        ))}
      </div>
    </section>
  )
}
