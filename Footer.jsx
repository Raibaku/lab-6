import { Compass } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span><Compass size={16} /> World Explorer</span>
        <p>Открывай новые страны и узнавай мир.</p>
        <small>Учебный React-проект · 2026</small>
      </div>
    </footer>
  )
}