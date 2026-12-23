'use client'

import styles from './Gallery.module.css'
import { ImageGrid } from '@/entities/Image/ImageGrid'

export function Gallery({ images, loading }) {
  if (loading) {
    return (
      <div className={styles.gallery}>
        <div className={styles.gallery__loading}>
          <div className={styles.gallery__loading_spinner}></div>
          <p className={styles.gallery__loading_text}>Загрузка изображений...</p>
        </div>
      </div>
    )
  }

  if (images.length === 0) {
    return (
      <div className={styles.gallery}>
        <div className={styles.gallery__empty}>
          <div className={styles.gallery__empty_icon}>🙄</div>
          <h3 className={styles.gallery__empty_title}>Изображения не найдены</h3>
          <p className={styles.gallery__empty_text}>
            Попробуйте изменить поисковый запрос или фильтры
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.gallery__container}>
        <ImageGrid images={images} />
      </div>
    </div>
  )
}