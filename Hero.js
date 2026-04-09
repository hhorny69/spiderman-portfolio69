import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.halftone} />
      <div className={styles.burst}>
        {Array.from({length: 20}).map((_, i) => (
          <div key={i} className={styles.ray} style={{ '--angle': `${i * 18}deg` }} />
        ))}
      </div>
      <div className={styles.content}>
        <div className={styles.caption}>📍 Где-то в интернете...</div>
        <div className={styles.titlePanel}>
          <div className={styles.bangWord}>ВАУ!</div>
          <h1 className={styles.heroTitle}>
            Сабина<br/>
            <span>Бадамшина</span>
          </h1>
          <div className={styles.subtitle}>
            Веб-разработчик<br/>
            <span className={styles.subtitleSub}>студентка 4 курса</span>
          </div>
        </div>
        <div className={styles.bubble}>
          «С большой силой приходит большая ответственность.»
        </div>
        <div className={styles.cta}>
          <a href="#about" className={styles.btnRed}>Обо мне!</a>
          <a href="#contact" className={styles.btnBlue}>Связаться</a>
        </div>
      </div>
      <div className={styles.spiderSide}>
        <div className={styles.thread}/>
        <svg className={styles.spiderSvg} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="47" fill="#000" />
          <circle cx="50" cy="50" r="44" fill="#e8001c" />
          <line x1="50" y1="6" x2="50" y2="94" stroke="#000" strokeWidth="1.5"/>
          <line x1="6" y1="50" x2="94" y2="50" stroke="#000" strokeWidth="1.5"/>
          <line x1="15" y1="15" x2="85" y2="85" stroke="#000" strokeWidth="1.2"/>
          <line x1="85" y1="15" x2="15" y2="85" stroke="#000" strokeWidth="1.2"/>
          <path d="M20 20 Q50 35 80 20" stroke="#000" strokeWidth="1.2" fill="none"/>
          <path d="M10 42 Q50 52 90 42" stroke="#000" strokeWidth="1.2" fill="none"/>
          <path d="M10 58 Q50 48 90 58" stroke="#000" strokeWidth="1.2" fill="none"/>
          <path d="M20 78 Q50 65 80 78" stroke="#000" strokeWidth="1.2" fill="none"/>
          <path d="M14 38 Q22 22 40 30 Q34 46 18 46 Z" fill="white" stroke="#000" strokeWidth="2"/>
          <path d="M86 38 Q78 22 60 30 Q66 46 82 46 Z" fill="white" stroke="#000" strokeWidth="2"/>
        </svg>
        <div className={styles.sfx}>THWIP!</div>
      </div>
    </section>
  )
}
