'use client';

import React, { useState, useEffect } from 'react';
import type { Article } from '@/app/lib/aggregator';
import SourceBadge from './SourceBadge';
import { timeAgo, formatDate, leanHoverColor } from '@/app/lib/utils';

interface HeroSectionProps { articles: Article[]; }

const PLACEHOLDER_IMG = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZThlMmQ5Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzk5OTI4NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';

const CATEGORY_COLORS: Record<string, string> = {
  Politics: '#C8192A', News: '#C8192A',
  Entertainment: '#1a2744', Technology: '#1a2744', Business: '#1a2744',
};

function CategoryPill({ category }: { category: string }) {
  return (
    <span className="text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5"
      style={{ backgroundColor: CATEGORY_COLORS[category] || '#1a2744', fontFamily: "'Inter', sans-serif" }}>
      {category}
    </span>
  );
}

export default function HeroSection({ articles }: HeroSectionProps) {
  const withImages = articles.filter((a) => a.imageUrl);
  const featured = withImages.length > 0 ? withImages : articles;
  const sidebarArticles = articles.slice(0, 10);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const count = Math.min(featured.length, 6);
    if (count <= 1) return;
    const interval = setInterval(() => setCurrentIdx((prev) => (prev + 1) % count), 10000);
    return () => clearInterval(interval);
  }, [featured.length]);

  const hero = featured[currentIdx] || featured[0];
  if (!hero) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-5" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <div className="relative group">
            <a href={hero.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
              <img src={hero.imageUrl || PLACEHOLDER_IMG} alt={hero.title}
                className="w-full h-72 md:h-96 object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }} />
            </a>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <CategoryPill category={hero.category} />
              <span className="text-white text-[9px] font-black uppercase tracking-[0.18em] px-2 py-0.5"
                style={{ backgroundColor: '#C8192A', fontFamily: "'Inter', sans-serif" }}>Breaking</span>
            </div>
            <div className="absolute bottom-3 left-3 flex gap-1.5">
              {Array.from({ length: Math.min(featured.length, 6) }).map((_, i) => (
                <button key={i} onClick={() => setCurrentIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === currentIdx ? 'bg-white scale-125' : 'bg-white/50'}`}
                  aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>
          <div className="mt-3 border-l-4 border-[#C8192A] pl-4">
            <div className="flex items-center gap-3 mb-2">
              <SourceBadge source={hero.source} lean={hero.lean} showLean />
              <span className="text-xs text-[#666]">{timeAgo(hero.pubDate)}</span>
            </div>
            <a href={hero.url} target="_blank" rel="noopener noreferrer">
              <h1 className="font-serif text-2xl md:text-[2rem] font-bold text-[#1a1a1a] leading-tight transition-colors duration-200"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1.2 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8192A')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}>
                {hero.title}
              </h1>
            </a>
            {(hero.synopsis || hero.excerpt) && (
              <p className="mt-2.5 text-[14px] text-[#444] leading-relaxed line-clamp-3"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                {hero.synopsis || hero.excerpt}
              </p>
            )}
            <a href={hero.url} target="_blank" rel="noopener noreferrer"
              className="inline-block mt-3 text-[11px] font-bold text-[#C8192A] hover:text-[#A01020] uppercase tracking-[0.15em] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}>
              Read More →
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="border-b-2 border-[#C8192A] mb-3 pb-1">
            <h2 className="text-[11px] font-black text-[#1a2744] uppercase tracking-[0.2em]"
              style={{ fontFamily: "'Inter', sans-serif" }}>Latest News</h2>
          </div>
          <div className="flex flex-col divide-y divide-[#d9d2c8]">
            {sidebarArticles.map((article) => (
              <div key={article.id} className="py-3 flex gap-3">
                {article.imageUrl ? (
                  <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
                    <img src={article.imageUrl} alt={article.title} className="w-16 h-16 object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </a>
                ) : (
                  <div className="w-16 h-16 bg-[#EDE7D9] flex-shrink-0 flex items-center justify-center">
                    <span className="text-[#999] text-xs text-center px-1 leading-tight">{article.source.slice(0, 3)}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="mb-1">
                    <span className="text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5"
                      style={{ backgroundColor: CATEGORY_COLORS[article.category] || '#1a2744', fontFamily: "'Inter', sans-serif" }}>
                      {article.category}
                    </span>
                  </div>
                  <a href={article.url} target="_blank" rel="noopener noreferrer">
                    <h3 className="text-[13px] font-bold text-[#1a1a1a] leading-snug line-clamp-3 transition-colors duration-200"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#C8192A')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}>
                      {article.title}
                    </h3>
                  </a>
                  <p className="text-[10px] text-[#aaa] mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {article.source} · {formatDate(article.pubDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
