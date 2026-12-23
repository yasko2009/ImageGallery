'use client'

import styles from './Filter.module.css'

export function Filter({ filters, onFilterChange }) {
  const categories = [
    { id: 'all', label: 'Все' },
    { id: 'nature', label: 'Природа' },
    { id: 'city', label: 'Города' },
    { id: 'portrait', label: 'Портреты' },
    { id: 'animals', label: 'Животные' },
    { id: 'food', label: 'Еда' }
  ]

  const sortOptions = [
    { id: 'popular', label: 'По популярности' },
    { id: 'latest', label: 'По дате' },
    { id: 'oldest', label: 'Сначала старые' }
  ]

  const handleCategoryChange = (category) => {
    onFilterChange({ category })
  }

  const handleSortChange = (sort) => {
    onFilterChange({ sort })
  }

  return (
    <div className={styles.filter}>
      <div className={styles.filter__header}>
        <h3 className={styles.filter__title}>Фильтры</h3>
        <button 
          className={styles.filter__clear}
          onClick={() => {
            onFilterChange({ category: 'all', sort: 'popular' })
          }}
        >
          Сбросить
        </button>
      </div>
      
      <div className={styles.filter__grid}>
        <div className={styles.filter__group}>
          <label className={styles.filter__label}>Категория</label>
          <div className={styles.filter__options}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.filter__option} ${
                  filters.category === cat.id ? styles.filter__option_active : ''
                }`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className={styles.filter__group}>
          <label className={styles.filter__label}>Сортировка</label>
          <select
            value={filters.sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className={styles.filter__select}
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}