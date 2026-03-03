'use client';

import React from 'react';
import type { Article } from '@/app/lib/aggregator';
import { timeAgo, getFaviconUrl } from '@/app/lib/utils';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'image-top';
}

const PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIyNSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZThlMmQ5Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzk5OTI4NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkhOPC90ZXh0Pjwvc3ZnPg==';

const CATEGORY_COLORS: Record<string, string> = {
  Politics: '#C8192A', News: '#C8192A',
  Entertainment: '#1a2744', Technology: '#1a2744', Business: '#1a2744', Misc: '#555555',
};

const LEAN_LABELS: Record<string, string> = { left: 'Left', right: 'Right', center: 'Center' };
const LEAN_COLORS: Record<string, string> = { left: '#1a56a0', right: '#C8192A', center: '#555555' };

function CategoryPill({ category }: { category: string }) {
  return (
    <span className="text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 flex-shrink-0"
      style={{ backgroundColor: CATEGORY_COLORS[category] || '#555555', fontFamily: "'Inter', sans-serif" }}>
      {category}
    </span>
  );
}

function LeanBadge({ lean }: { lean: string }) {
  if (!lean || lean === 'unknown') return null;
  const color = LEAN_COLORS[lean] || '#555';
  return (
    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 border flex-shrink-0"
      style={{ color, borderColor: color, fontFamily: "'Inter', sans-serif" }}>
      {LEAN_LABELS[lean] || lean}
    </span>
  );
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  if (variant === 'image-top') {
    return (
      <article className="border border-[#d9d2c8] shadow-sm hover:shadow-md transition-shadow flex flex-col" style={{ backgroundColor: '#ffffff' }}>
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
          <img src={article.imageUrl || PLACEHOLDER} alt={article.title}
            className="w-full h-44 object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => ((e.target as HTMLImageElement).src = PLACEHOLDER)} />
        </a>
        <div className="p-3 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <CategoryPill category={article.category} />
            <LeanBadge lean={article.lean} />
            <span className="text-[10px] text-[#aaa] ml-auto" style={{ fontFamily: "'Inter', sans-serif" }}>{timeAgo(article.pubDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <img src={getFaviconUrl(article.sourceUrl)} alt={article.source} className="w-3 h-3 rounded-sm"
              onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
            <span className="text-[10px] font-bold text-[#666] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>{article.source}</span>
          </div>
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex-1">
            <h3 className="font-serif text-[13px] font-bold text-[#1a1a1a] leading-snug line-clamp-3 transition-colors duration-200 mb-1.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C8192A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}>
              {article.title}
            </h3>
          </a>
          {(article.synopsis || article.excerpt) && (
            <p className="text-[11px] text-[#666] leading-relaxed line-clamp-2 mt-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              {article.synopsis || article.excerpt}
            </p>
          )}
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="flex gap-3 py-3 border-b border-[#d9d2c8] last:border-b-0">
        {article.imageUrl ? (
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
            <img src={article.imageUrl} alt={article.title} className="w-20 h-16 object-cover"
              onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
          </a>
        ) : (
          <div className="w-20 h-16 bg-[#EDE7D9] flex-shrink-0 flex items-center justify-center text-[10px] text-[#999] font-bold">
            {article.source.slice(0, 3)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
            <CategoryPill category={article.category} />
            <LeanBadge lean={article.lean} />
          </div>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            <h3 className="font-serif text-[13px] font-bold text-[#1a1a1a] leading-snug line-clamp-2 transition-colors duration-200"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C8192A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}>
              {article.title}
            </h3>
          </a>
          <p className="text-[10px] text-[#aaa] mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>{article.source} · {timeAgo(article.pubDate)}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="border border-[#d9d2c8] shadow-sm hover:shadow-md transition-shadow p-4" style={{ backgroundColor: '#ffffff' }}>
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <CategoryPill category={article.category} />
        <LeanBadge lean={article.lean} />
        <span className="text-[10px] text-[#999] ml-auto">{timeAgo(article.pubDate)}</span>
      </div>
      <div className="flex items-center gap-1.5 mb-2">
        <img src={getFaviconUrl(article.sourceUrl)} alt={article.source} className="w-3.5 h-3.5 rounded-sm"
          onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
        <span className="text-xs font-bold text-[#666] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>{article.source}</span>
      </div>
      <a href={article.url} target="_blank" rel="noopener noreferrer">
        <h3 className="font-serif font-bold text-[#1a1a1a] leading-snug text-[15px] mb-2 line-clamp-3 transition-colors duration-200"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#C8192A')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}>
          {article.title}
        </h3>
      </a>
      {(article.synopsis || article.excerpt) && (
        <p className="text-[12px] text-[#555] leading-relaxed line-clamp-3" style={{ fontFamily: "'Inter', sans-serif" }}>
          {article.synopsis || article.excerpt}
        </p>
      )}
    </article>
  );
}
