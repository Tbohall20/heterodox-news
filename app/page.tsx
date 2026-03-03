import { fetchAllFeeds } from '@/app/lib/aggregator';
import TopBar from '@/app/components/TopBar';
import NavBar from '@/app/components/NavBar';
import HeroSection from '@/app/components/HeroSection';
import BreakingNewsTicker from '@/app/components/BreakingNewsTicker';
import CategoryGridLayout from '@/app/components/CategoryGridLayout';
import NewsGrid from '@/app/components/NewsGrid';
import SubscribeBanner from '@/app/components/SubscribeBanner';
import HeterodoxLogo from '@/app/components/HeterodoxLogo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  let articles: Awaited<ReturnType<typeof fetchAllFeeds>> = [];

  try {
    articles = await fetchAllFeeds();
  } catch (err) {
    console.error('[page] Failed to fetch feeds:', err);
  }

  // Build category map
  const byCategory: Record<string, typeof articles> = {};
  for (const article of articles) {
    if (!byCategory[article.category]) byCategory[article.category] = [];
    byCategory[article.category].push(article);
  }

  // Hero uses top 15 most recent
  const heroArticles = articles.slice(0, 15);

  // Ticker uses top 15 most recent
  const tickerArticles = articles.slice(0, 15);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#ffffff' }}>
      <TopBar />
      <NavBar />

      {/* Amber accent line under nav */}
      <div className="h-px bg-[#C8860A]/20" />

      {/* Hero Section */}
      <HeroSection articles={heroArticles} />

      {/* Breaking News Ticker — mid-page, between hero and categories */}
      <BreakingNewsTicker articles={tickerArticles} />

      {/* Divider */}
      <div className="h-px bg-[#e5e5e5] max-w-7xl mx-auto" />

      {/* Category Grid Sections (Breaking News, Politics, News, Entertainment, Business, Technology) */}
      <CategoryGridLayout articlesByCategory={byCategory} />

      {/* Subscribe Banner */}
      <SubscribeBanner />

      {/* Tabbed News Grid */}
      <NewsGrid articles={articles} />

      {/* Footer */}
      <footer className="bg-[#111111] text-white py-10 px-4 mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <HeterodoxLogo onAmber />
            <div className="flex gap-8 text-[11px] text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>
              <a href="#" className="hover:text-[#C8860A] transition-colors uppercase tracking-wider">About</a>
              <a href="#" className="hover:text-[#C8860A] transition-colors uppercase tracking-wider">Contact</a>
              <a href="#" className="hover:text-[#C8860A] transition-colors uppercase tracking-wider">Privacy</a>
              <a href="#" className="hover:text-[#C8860A] transition-colors uppercase tracking-wider">Terms</a>
            </div>
            <p className="text-[11px] text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
              © {new Date().getFullYear()} Heterodox Media. All rights reserved.
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-[11px] text-gray-600 italic" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
              News That Matters — from every angle.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
