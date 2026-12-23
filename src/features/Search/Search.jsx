'use client'

import { useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import styles from './Search.module.css'

export function Search({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <div className={styles.search}>
      <form onSubmit={handleSubmit} className={styles.search__form}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск изображений..."
          className={styles.search__input}
        />
        <button type="submit" className={styles.search__button}>
          <SearchIcon size={20} />
          <span className={styles.search__button_text}>Найти</span>
        </button>
      </form>
    </div>
  )
}