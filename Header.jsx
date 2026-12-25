import { NavLink } from 'react-router-dom'
import { Compass } from 'lucide-react'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoIcon}><Compass size={21} /></span>
          <span>world<span className={styles.logoAccent}>explorer</span></span>
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>Главная</NavLink>
          <NavLink to="/countries" className={({ isActive }) => isActive ? styles.active : ''}>Страны</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ''}>О проекте</NavLink>
        </nav>
      </div>
    </header>
  )
}