'use client'

import { useState } from 'react'
import { ImageCard } from './ImageCard'
import styles from './ImageGrid.module.css'

export function ImageGrid({ images }) {
  const [likedImages, setLikedImages] = useState(new Set())

  const handleLike = (imageId, isLiked) => {
    const newLikedImages = new Set(likedImages)
    if (isLiked) {
      newLikedImages.add(imageId)
    } else {
      newLikedImages.delete(imageId)
    }
    setLikedImages(newLikedImages)
  }

  const handleDownload = (image) => {
    window.open(image.src.original, '_blank')
  }

  return (
    <div className={styles.image_grid}>
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          onLike={handleLike}
          onDownload={handleDownload}
        />
      ))}
    </div>
  )
}