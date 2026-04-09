import styles from './About.module.css'

export default function About() {
  return (
    <section className={`web-bg ${styles.about}`} id="about">
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.panelStack}>
            <div className={styles.panelTop}>
              <div className={styles.avatar}>
  <img src="/spider.jpg" className={styles.avatarPhoto} />
  </div>
            </div>
            <div className={styles.panelCaption}>Разработчик.</div>
          </div>
          <div className={styles.sfx}>POW!</div>
        </div>

        <div className={styles.right}>
          <h2 className="section-title">Обо <span>мне</span></h2>
          <div className="divider" />

          <div className={styles.bioPanel}>
            <p className={styles.bio}>
              Привет! Меня зовут <strong>Сабина. </strong> — Я студентка 4 курса
              и веб-разработчик. Работаю с <strong>JavaScript</strong>, <strong>HTML</strong>,
              <strong> CSS</strong> и <strong>React</strong>.
              Создаю интерфейсы, которые не просто работают, но и выглядят круто!
            </p>
          </div>

          <div className={styles.facts}>
            {[
              { icon: '🎓', label: 'Образование', value: '4 курс, программирование' },
              { icon: '💻', label: 'Специализация', value: 'Frontend разработка' },
              { icon: '📍', label: 'Статус', value: 'Открыто к предложениям' },
              { icon: '🕷️', label: 'Суперсила', value: 'Укладываться в дедлайны' },
            ].map(f => (
              <div key={f.label} className={styles.fact}>
                <span className={styles.factIcon}>{f.icon}</span>
                <div>
                  <div className={styles.factLabel}>{f.label}</div>
                  <div className={styles.factValue}>{f.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
