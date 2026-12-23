'use client'

import { useState } from 'react'
import { Heart, Download, Eye } from 'lucide-react'
import styles from './ImageCard.module.css'

export function ImageCard({ image, onLike, onDownload }) {
  const [isLiked, setIsLiked] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    if (onLike) onLike(image.id, !isLiked)
  }

  const handleDownload = () => {
    if (onDownload) onDownload(image)
  }

  return (
    <div className={styles.image_card}>
      <div className={styles.image_card__image_wrapper}>
        <img 
          src={image.src.medium} 
          alt={image.alt || 'Изображение'} 
          className={styles.image_card__image}
          loading="lazy"
        />
      </div>
      
      <div className={styles.image_card__content}>
        <h3 className={styles.image_card__title}>
          {image.alt || 'Без названия'}
        </h3>
        
        <div className={styles.image_card__author}>
          📷 {image.photographer}
        </div>
        
        <div className={styles.image_card__info}>
          <span className={styles.image_card__size}>
            {Math.floor(image.width)} × {Math.floor(image.height)}
          </span>
          
          <div className={styles.image_card__actions}>
            <button 
              className={`${styles.image_card__button} ${styles.image_card__button_like}`}
              onClick={handleLike}
              title="Добавить в избранное"
            >
              <Heart 
                size={18} 
                fill={isLiked ? "#e74c3c" : "none"} 
                color={isLiked ? "#e74c3c" : "#7f8c8d"} 
              />
            </button>
            
            <button 
              className={`${styles.image_card__button} ${styles.image_card__button_download}`}
              onClick={handleDownload}
              title="Скачать"
            >
              <Download size={18} color="#7f8c8d" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}