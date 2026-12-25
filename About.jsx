import { Code2, Database, Smartphone, Layers3 } from 'lucide-react'
import styles from './About.module.css'

const technologies = [
  { icon: Code2, title: 'React', text: 'Создание интерфейса с помощью компонентов и состояния.' },
  { icon: Layers3, title: 'React Router', text: 'Переход между тремя страницами без перезагрузки.' },
  { icon: Database, title: 'REST Countries API', text: 'Получение информации о странах через fetch и JSON.' },
  { icon: Smartphone, title: 'CSS Modules', text: 'Отдельные стили компонентов и адаптация под мобильные устройства.' },
]

export default function About() {
  return (
    <section className={`container ${styles.page}`}>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>О ПРОЕКТЕ</span>
        <h1 className="page-title">Знакомство с миром<br /><span>в пару кликов.</span></h1>
        <p className="muted">World Explorer — учебное веб-приложение, которое помогает быстро находить основную информацию о странах мира.</p>
      </div>
      <div className={styles.panel}>
        <h2>Как это работает?</h2>
        <p>На странице «Страны» приложение отправляет запрос к открытому REST Countries API. Сервер возвращает данные в формате JSON, после чего React отображает список стран. Пользователь может искать страны по названию или столице и фильтровать их по регионам.</p>
      </div>
      <h2 className={styles.subheading}>Технологии проекта</h2>
      <div className={styles.techGrid}>
        {technologies.map(({ icon: Icon, title, text }) => <article className={styles.techCard} key={title}><span><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <div className={styles.note}><b>Цель проекта</b><p>Закрепить навыки разработки многостраничного приложения на React, работы с внешним API, компонентного подхода и адаптивной вёрстки.</p></div>
    </section>
  )
}