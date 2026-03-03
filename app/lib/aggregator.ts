import Parser from 'rss-parser';
import Anthropic from '@anthropic-ai/sdk';
import { SOURCES, categorizeArticle, type Lean } from './sources';

export interface Article {
  id: string;
  title: string;
  url: string;
  source: string;
  sourceUrl: string;
  lean: Lean;
  pubDate: string;
  excerpt: string;
  synopsis: string;
  imageUrl: string;
  category: string;
}

interface CacheEntry {
  articles: Article[];
  fetchedAt: number;
}

// Module-level cache — lives for the process lifetime
let cache: CacheEntry | null = null;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_ARTICLES_PER_SOURCE = 5;

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: false }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: false }],
      ['enclosure', 'enclosure'],
    ],
  },
  requestOptions: {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; HeterodoxNews/1.0)',
    },
  },
  timeout: 4000,
});

function extractImage(item: Record<string, unknown>): string {
  // Try media:content
  const mc = item['mediaContent'] as Record<string, unknown> | undefined;
  if (mc?.['$'] && (mc['$'] as Record<string, string>)['url']) {
    return (mc['$'] as Record<string, string>)['url'];
  }
  // Try media:thumbnail
  const mt = item['mediaThumbnail'] as Record<string, unknown> | undefined;
  if (mt?.['$'] && (mt['$'] as Record<string, string>)['url']) {
    return (mt['$'] as Record<string, string>)['url'];
  }
  // Try enclosure
  const enc = item['enclosure'] as Record<string, string> | undefined;
  if (enc?.url && enc?.type?.startsWith('image')) {
    return enc.url;
  }
  // Try to extract from content/description with regex
  const content = (item['content'] as string) || (item['contentSnippet'] as string) || '';
  const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch) return imgMatch[1];

  return '';
}

function cleanExcerpt(raw: string): string {
  if (!raw) return '';
  // Strip HTML tags
  const text = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.slice(0, 300);
}

function makeId(source: string, url: string): string {
  return Buffer.from(`${source}:${url}`).toString('base64').slice(0, 16);
}

async function fetchSourceFeed(source: (typeof SOURCES)[0]): Promise<Article[]> {
  try {
    const feed = await parser.parseURL(source.rss);
    const items = (feed.items || []).slice(0, MAX_ARTICLES_PER_SOURCE);

    return items.map((item): Article => {
      const title = item.title || 'Untitled';
      const url = item.link || source.url;
      const rawExcerpt = item.contentSnippet || item.content || item.summary || '';
      const excerpt = cleanExcerpt(rawExcerpt);
      const pubDate = item.isoDate || item.pubDate || new Date().toISOString();
      const imageUrl = extractImage(item as unknown as Record<string, unknown>);
      const category = categorizeArticle(title, source.name);

      return {
        id: makeId(source.name, url),
        title,
        url,
        source: source.name,
        sourceUrl: source.url,
        lean: source.lean,
        pubDate,
        excerpt,
        synopsis: '',
        imageUrl,
        category,
      };
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[aggregator] Failed to fetch ${source.name}: ${msg}`);
    return [];
  }
}

async function generateSynopsis(title: string, excerpt: string): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) return excerpt.slice(0, 150);
  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 100,
      messages: [
        {
          role: 'user',
          content: `Write a neutral 2-sentence synopsis of this news article. Be factual, concise, and objective. Do not editorialize.\n\nHeadline: ${title}\nExcerpt: ${excerpt}\n\nSynopsis:`,
        },
      ],
    });
    const block = response.content[0];
    if (block.type === 'text') return block.text.trim();
    return excerpt.slice(0, 150);
  } catch (err) {
    console.warn('[aggregator] Synopsis generation failed:', err);
    return excerpt.slice(0, 150);
  }
}

export async function fetchAllFeeds(lean?: Lean): Promise<Article[]> {
  const now = Date.now();
  const isStale = !cache || now - cache.fetchedAt > CACHE_TTL_MS;

  if (isStale) {
    console.log('[aggregator] Cache stale — fetching all feeds...');
    const skipSynopsis = process.env.SKIP_SYNOPSIS === 'true';

    // Fetch all sources in parallel with concurrency
    const BATCH_SIZE = 10;
    const allArticles: Article[] = [];

    for (let i = 0; i < SOURCES.length; i += BATCH_SIZE) {
      const batch = SOURCES.slice(i, i + BATCH_SIZE);
      const results = await Promise.allSettled(batch.map(fetchSourceFeed));
      for (const r of results) {
        if (r.status === 'fulfilled') allArticles.push(...r.value);
      }
    }

    // Sort by date descending
    allArticles.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    // Generate synopses if enabled (sequentially to avoid rate limits)
    if (!skipSynopsis) {
      console.log('[aggregator] Generating AI synopses...');
      for (const article of allArticles.slice(0, 30)) {
        article.synopsis = await generateSynopsis(article.title, article.excerpt);
      }
    } else {
      // Use excerpt as synopsis fallback
      for (const article of allArticles) {
        article.synopsis = article.excerpt.slice(0, 150) || article.title;
      }
    }

    cache = { articles: allArticles, fetchedAt: now };
    console.log(`[aggregator] Fetched ${allArticles.length} articles total.`);
  }

  const articles = cache!.articles;
  if (lean) return articles.filter((a) => a.lean === lean);
  return articles;
}

export function getCacheAge(): number {
  if (!cache) return Infinity;
  return Date.now() - cache.fetchedAt;
}

export function getCachedArticles(): Article[] {
  return cache?.articles || [];
}
