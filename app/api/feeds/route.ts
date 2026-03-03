import { NextRequest, NextResponse } from 'next/server';
import { fetchAllFeeds, getCacheAge } from '@/app/lib/aggregator';
import type { Lean } from '@/app/lib/sources';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lean = searchParams.get('lean') as Lean | null;
    const category = searchParams.get('category');
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const validLeans: Lean[] = ['left', 'right', 'center'];
    const leanFilter = lean && validLeans.includes(lean) ? lean : undefined;

    let articles = await fetchAllFeeds(leanFilter);

    if (category && category !== 'all') {
      articles = articles.filter(
        (a) => a.category.toLowerCase() === category.toLowerCase()
      );
    }

    const total = articles.length;
    const start = (page - 1) * limit;
    const paginated = articles.slice(start, start + limit);

    return NextResponse.json({
      articles: paginated,
      total,
      page,
      limit,
      hasMore: start + limit < total,
      cacheAgeSeconds: Math.floor(getCacheAge() / 1000),
    });
  } catch (err) {
    console.error('[/api/feeds] Error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch feeds', articles: [], total: 0, hasMore: false },
      { status: 500 }
    );
  }
}
