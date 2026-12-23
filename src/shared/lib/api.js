const API_URL = '/api/images';

export async function fetchImages(options = {}) {
  const {
    query = '',
    page = 1,
    per_page = 30,
    category = 'all',
  } = options;

  try {
    const params = new URLSearchParams({
      page: String(page),
      per_page: String(per_page),
    });

    if (query.trim()) {
      params.set('query', query.trim());
    } else if (category !== 'all') {
      params.set('category', category);
    }

    const response = await fetch(
      `${API_URL}?${params.toString()}`,
      { cache: 'no-store' }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || `Ошибка сервера: ${response.status}`
      );
    }

    return {
      photos: data.photos || [],
      page: data.page,
      per_page: data.per_page,
      total_results: data.total_results,
      next_page: data.next_page,
    };
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}