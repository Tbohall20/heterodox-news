'use client';

import React from 'react';
import type { Article } from '@/app/lib/aggregator';
import SourceBadge from './SourceBadge';
import { timeAgo, leanHoverColor, getFaviconUrl } from '@/app/lib/utils';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'image-top';
}

const PLACEHOLDER = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIyNSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZThlMmQ5Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzk5OTI4NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkhOPC90ZXh0Pjwvc3ZnPg==';

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const hoverColor = leanHoverColor(article.lean);

  // Image-top card (used in category tab section)
  if (variant === 'image-top') {
    return (
      <article className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
          <img
            src={article.imageUrl || PLACEHOLDER}
            alt={article.title}
            className="w-full h-44 object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => ((e.target as HTMLImageElement).src = PLACEHOLDER)}
          />
        </a>
        <div className="p-3 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <img
              src={getFaviconUrl(article.sourceUrl)}
              alt={article.source}
              className="w-3.5 h-3.5 rounded-sm"
              onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
            />
            <SourceBadge source={article.source} lean={article.lean} />
            <span className="text-[10px] text-[#aaa] ml-auto" style={{ fontFamily: "'Inter', sans-serif" }}>{timeAgo(article.pubDate)}</span>
          </div>
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex-1">
            <h3
              className="font-serif text-[13px] font-bold text-[#1a1a1a] leading-snug line-clamp-3 transition-colors duration-200 mb-1.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
            >
              {article.title}
            </h3>
          </a>
          {(article.synopsis || article.excerpt) && (
            <p
              className="text-[11px] text-[#666] leading-relaxed line-clamp-2 mt-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {article.synopsis || article.excerpt}
            </p>
          )}
        </div>
      </article>
    );
  }

  // Compact card (left thumb + right text)
  if (variant === 'compact') {
    return (
      <article className="flex gap-3 py-3 border-b border-gray-100 last:border-b-0 group">
        {article.imageUrl ? (
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-20 h-16 object-cover"
              onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
            />
          </a>
        ) : (
          <div className="w-20 h-16 bg-[#e8e2d9] flex-shrink-0 flex items-center justify-center text-[10px] text-[#999] font-bold">
            {article.source.slice(0, 3)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <SourceBadge source={article.source} lean={article.lean} className="mb-1" />
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            <h3
              className="font-serif text-[13px] font-bold text-[#1a1a1a] leading-snug line-clamp-2 transition-colors duration-200"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
            >
              {article.title}
            </h3>
          </a>
          <p className="text-[10px] text-[#aaa] mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>{timeAgo(article.pubDate)}</p>
        </div>
      </article>
    );
  }

  // Default card
  return (
    <article className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4">
      <div className="flex items-center gap-2 mb-2">
        <img
          src={getFaviconUrl(article.sourceUrl)}
          alt={article.source}
          className="w-4 h-4 rounded-sm"
          onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
        />
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-[#666] uppercase tracking-wide transition-colors duration-200"
          onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
        >
          {article.source}
        </a>
        <span className={`ml-1 inline-block w-1.5 h-1.5 rounded-full ${article.lean === 'left' ? 'bg-blue-600' : article.lean === 'right' ? 'bg-red-700' : 'bg-amber-600'}`} />
        <span className="text-[10px] text-[#999] ml-auto">{timeAgo(article.pubDate)}</span>
      </div>

      <a href={article.url} target="_blank" rel="noopener noreferrer">
        <h3
          className="font-serif font-bold text-[#1a1a1a] leading-snug text-[15px] mb-2 line-clamp-3 transition-colors duration-200"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
        >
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
