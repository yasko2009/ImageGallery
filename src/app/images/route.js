import { NextResponse } from 'next/server';

const BASE_URL = 'https://api.pexels.com/v1';

export async function GET(request) {
  const apiKey = process.env.PEXELS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Pexels API key is not configured' },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);

  const query = searchParams.get('query')?.trim() || '';
  const category = searchParams.get('category') || 'all';

  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const perPage = Math.min(
    80,
    Math.max(1, Number(searchParams.get('per_page')) || 30)
  );

  const searchQuery = query || (category !== 'all' ? category : '');

  const url = new URL(
    searchQuery
      ? `${BASE_URL}/search`
      : `${BASE_URL}/curated`
  );

  url.searchParams.set('page', String(page));
  url.searchParams.set('per_page', String(perPage));

  if (searchQuery) {
    url.searchParams.set('query', searchQuery);
  }

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: apiKey,
      },
      cache: 'no-store',
    });

    const responseText = await response.text();

    if (!response.ok) {
      console.error(
        'Pexels API error:',
        response.status,
        responseText
      );

      return NextResponse.json(
        {
          error: 'Pexels API request failed',
          status: response.status,
        },
        { status: response.status }
      );
    }

    if (!responseText) {
      return NextResponse.json(
        { error: 'Pexels returned an empty response' },
        { status: 502 }
      );
    }

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error('Invalid JSON response from Pexels');

      return NextResponse.json(
        { error: 'Invalid response from Pexels API' },
        { status: 502 }
      );
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error('Pexels connection error:', error);

    return NextResponse.json(
      { error: 'Unable to connect to Pexels API' },
      { status: 502 }
    );
  }
}