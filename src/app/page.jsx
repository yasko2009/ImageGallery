'use client'

import { useState, useEffect } from 'react'
import { Search } from '@/features/Search/Search'
import { Filter } from '@/features/Filter/Filter'
import { Gallery } from '@/widgets/Gallery/Gallery'
import { fetchImages } from '@/shared/lib/api'

export default function HomePage() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    category: 'all',
    sort: 'popular',
    orientation: 'all'
  })

  useEffect(() => {
    loadImages()
  }, [searchQuery, filters])

  const loadImages = async () => {
    try {
      setLoading(true)
      const data = await fetchImages({
        query: searchQuery,
        ...filters
      })
      setImages(data.photos || [])
    } catch (error) {
      console.error('Ошибка загрузки:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters })
  }

  return (
    <div className="container">
      <div className="page_content">
        <Search onSearch={handleSearch} />
        <Filter filters={filters} onFilterChange={handleFilterChange} />
        <Gallery images={images} loading={loading} />
      </div>
    </div>
  )
}