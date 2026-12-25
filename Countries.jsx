import { useEffect, useMemo, useState } from 'react'
import { Search, Users, MapPin, RotateCw } from 'lucide-react'
import styles from './Countries.module.css'

export default function Countries() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('Все регионы')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadCountries = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await fetch('https://countries.dev/countries?fields=name,capital,flags,population,region,alpha3Code')
        if (!response.ok) throw new Error(`Ошибка API: ${response.status}`)
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('API вернул данные в неожиданном формате.')

        // Приводим ответ Countries.dev к удобному для карточек формату.
        const normalizedCountries = data.map(country => ({
          ...country,
          cca3: country.alpha3Code,
          name: { common: country.name },
          capital: country.capital ? [country.capital] : [],
          flags: country.flags || {},
        }))

        setCountries(normalizedCountries.sort((a, b) => a.name.common.localeCompare(b.name.common, 'ru')))
      } catch (err) {
        console.error('Ошибка загрузки стран:', err)
        setError(err.message || 'Не удалось загрузить страны. Проверь подключение к интернету.')
      } finally {
        setLoading(false)
      }
    }
    loadCountries()
  }, [])

  const filtered = useMemo(() => countries.filter(country => {
    const matchesSearch = country.name.common.toLowerCase().includes(search.toLowerCase()) ||
      (country.capital || []).join(' ').toLowerCase().includes(search.toLowerCase())
    const matchesRegion = region === 'Все регионы' || country.region === region
    return matchesSearch && matchesRegion
  }), [countries, search, region])

  return (
    <section className={`container ${styles.page}`}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>ИНТЕРАКТИВНЫЙ СПРАВОЧНИК</span>
        <h1 className="page-title">Страны мира</h1>
        <p className="muted">Найди страну и узнай о ней немного больше.</p>
      </div>
      <div className={styles.filters}>
        <label className={styles.search}><Search size={19} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск страны или столицы..." /></label>
        <select value={region} onChange={e => setRegion(e.target.value)} aria-label="Выбрать регион">
          <option>Все регионы</option><option>Africa</option><option>Americas</option><option>Asia</option><option>Europe</option><option>Oceania</option><option>Antarctic</option>
        </select>
      </div>
      {loading && <div className={styles.message}><RotateCw className={styles.spin} /> Загружаем страны из API...</div>}
      {error && <div className={styles.error}>{error}<p>Проверь подключение к интернету и обнови страницу.</p></div>}
      {!loading && !error && <>
        <div className={styles.resultCount}>Найдено стран: <b>{filtered.length}</b></div>
        <div className={styles.grid}>
          {filtered.map(country => (
            <article className={styles.card} key={country.cca3}>
              <img src={country.flags?.svg || country.flags?.png} alt={`Флаг ${country.name.common}`} className={styles.flag} loading="lazy" />
              <div className={styles.cardBody}>
                <span className={styles.region}>{country.region || 'Регион не указан'}</span>
                <h2>{country.name.common}</h2>
                <p><MapPin size={15} /> {country.capital?.[0] || 'Столица не указана'}</p>
                <p><Users size={15} /> {Number(country.population || 0).toLocaleString('ru-RU')} чел.</p>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <div className={styles.message}>Ничего не найдено. Попробуй изменить запрос.</div>}
      </>}
    </section>
  )
}