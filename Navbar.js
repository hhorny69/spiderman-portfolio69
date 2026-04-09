import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = [
  { href: '#home', label: 'Главная' },
  { href: '#about', label: 'Обо мне' },
  { href: '#skills', label: 'Навыки' },
  { href: '#projects', label: 'Проекты' },
  { href: '#contact', label: 'Контакты' },
]

function SpiderManLogo() {
  return (
    <svg width="46" height="46" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="52" rx="34" ry="38" fill="#e8001c" stroke="#000" strokeWidth="4"/>
      <path d="M22 38 Q30 28 42 34 Q36 44 24 44 Z" fill="white" stroke="#000" strokeWidth="2.5"/>
      <path d="M78 38 Q70 28 58 34 Q64 44 76 44 Z" fill="white" stroke="#000" strokeWidth="2.5"/>
      <path d="M50 14 Q50 52 50 90" stroke="#000" strokeWidth="1.5" fill="none"/>
      <path d="M16 30 Q50 45 84 30" stroke="#000" strokeWidth="1.2" fill="none"/>
      <path d="M13 50 Q50 55 87 50" stroke="#000" strokeWidth="1.2" fill="none"/>
      <path d="M18 68 Q50 66 82 68" stroke="#000" strokeWidth="1.2" fill="none"/>
      <path d="M50 14 Q28 30 16 52" stroke="#000" strokeWidth="1.2" fill="none"/>
      <path d="M50 14 Q72 30 84 52" stroke="#000" strokeWidth="1.2" fill="none"/>
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        <SpiderManLogo />
        <span className={styles.logoText}>ПОРТФОЛИО</span>
      </div>
      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
      </ul>
      <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="menu">
        <span /><span /><span />
      </button>
    </nav>
  )
}
