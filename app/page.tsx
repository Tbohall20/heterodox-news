import { fetchAllFeeds } from '@/app/lib/aggregator';
import TopBar from '@/app/components/TopBar';
import NavBar from '@/app/components/NavBar';
import HeroSection from '@/app/components/HeroSection';
import BreakingNewsTicker from '@/app/components/BreakingNewsTicker';
import CategoryGridLayout from '@/app/components/CategoryGridLayout';
import NewsGrid from '@/app/components/NewsGrid';
import Image from 'next/image';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  let articles: Awaited<ReturnType<typeof fetchAllFeeds>> = [];
  try {
    articles = await fetchAllFeeds();
  } catch (err) {
    console.error('[page] Failed to fetch feeds:', err);
  }

  const byCategory: Record<string, typeof articles> = {};
  for (const article of articles) {
    if (!byCategory[article.category]) byCategory[article.category] = [];
    byCategory[article.category].push(article);
  }

  const politics = articles.filter((a) => a.category?.toLowerCase() === 'politics');
  const nonPolitics = articles.filter((a) => a.category?.toLowerCase() !== 'politics');
  const heroArticles = [...politics, ...nonPolitics].slice(0, 15);
  const tickerArticles = articles.slice(0, 15);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
      <TopBar />
      <NavBar />
      <HeroSection articles={heroArticles} />
      <BreakingNewsTicker articles={tickerArticles} />
      <div className="h-px max-w-7xl mx-auto" style={{ backgroundColor: '#d9d2c8' }} />
      <CategoryGridLayout articlesByCategory={byCategory} />
      <NewsGrid articles={articles} />
      <footer className="py-10 px-4 mt-8" style={{ backgroundColor: '#1a2744' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Image src="/logo-main.jpg" alt="Heterodox Media" width={140} height={42} className="h-10 w-auto object-contain" />
            <div className="flex gap-8 text-[11px] text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
              <a href="/about" className="hover:text-white transition-colors uppercase tracking-wider">About</a>
              <a href="/contact" className="hover:text-white transition-colors uppercase tracking-wider">Contact</a>
              <a href="/privacy" className="hover:text-white transition-colors uppercase tracking-wider">Privacy</a>
              <a href="/terms" className="hover:text-white transition-colors uppercase tracking-wider">Terms</a>
            </div>
            <p className="text-[11px] text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
              © {new Date().getFullYear()} Heterodox Media. All rights reserved.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-[11px] text-gray-500 italic" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
              News That Matters — From Every Angle
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
