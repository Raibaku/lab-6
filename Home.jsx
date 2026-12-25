import { Link } from 'react-router-dom'
import { ArrowRight, Globe2, Map, Sparkles } from 'lucide-react'
import styles from './Home.module.css'

export default function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}><Sparkles size={15} /> ТВОЁ ПУТЕШЕСТВИЕ НАЧИНАЕТСЯ ЗДЕСЬ</span>
            <h1>Мир намного<br /><em>больше,</em> чем кажется.</h1>
            <p>Изучай страны, открывай необычные места и узнавай интересные факты о нашей планете.</p>
            <Link to="/countries" className={styles.button}>Исследовать страны <ArrowRight size={18} /></Link>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.globe}>🌍</div>
            <div className={styles.floatCard}><span>🌐</span><div><b>195+</b><small>стран мира</small></div></div>
            <div className={styles.coordinate}>20° 00' N&nbsp; 10° 00' E</div>
          </div>
        </div>
      </section>
      <section className={`container ${styles.features}`}>
        <div className={styles.sectionHeading}><span>ПОЗНАВАЙ МИР</span><h2>Путешествуй, не выходя из дома</h2></div>
        <div className={styles.featureGrid}>
          <article className={styles.feature}><div className={styles.featureIcon}><Globe2 /></div><h3>Страны мира</h3><p>Знакомься с государствами, их столицами, флагами и населением.</p></article>
          <article className={styles.feature}><div className={styles.featureIcon}><Map /></div><h3>Новые открытия</h3><p>Находи интересные направления и расширяй свои знания о планете.</p></article>
          <article className={styles.feature}><div className={styles.featureIcon}><Sparkles /></div><h3>Актуальные данные</h3><p>Информация о странах загружается из открытого REST Countries API.</p></article>
        </div>
      </section>
    </div>
  )
}