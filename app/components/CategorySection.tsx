'use client';

import React from 'react';
import type { Article } from '@/app/lib/aggregator';
import SourceBadge from './SourceBadge';
import { timeAgo, leanHoverColor } from '@/app/lib/utils';

interface CategorySectionProps {
  title: string;
  articles: Article[];
  accentColor?: string;
}

function SectionHeader({ title, accentColor = '#C8860A' }: { title: string; accentColor?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2" style={{ borderColor: accentColor }}>
      <div className="w-1 h-5 flex-shrink-0" style={{ backgroundColor: accentColor }} />
      <h2
        className="text-[13px] font-black text-[#1a2744] uppercase tracking-[0.15em]"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function CategorySection({ title, articles, accentColor = '#C8860A' }: CategorySectionProps) {
  const items = articles.slice(0, 5);
  if (items.length === 0) return null;

  return (
    <div>
      <SectionHeader title={title} accentColor={accentColor} />
      <div className="flex flex-col gap-0">
        {items.map((article, i) => {
          const hoverColor = leanHoverColor(article.lean);
          const summary = article.synopsis || article.excerpt;
          return (
            <div key={article.id} className="py-3.5 border-b border-gray-100 last:border-b-0 group">
              {/* Source + time row */}
              <div className="flex items-center gap-2 mb-1.5">
                <SourceBadge source={article.source} lean={article.lean} />
                <span className="text-[10px] text-[#aaa] ml-auto">{timeAgo(article.pubDate)}</span>
              </div>

              {/* Headline */}
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <h3
                  className="text-[14px] font-bold text-[#1a1a1a] leading-snug transition-colors duration-200 mb-1.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
                >
                  {article.title}
                </h3>
              </a>

              {/* Synopsis — key change: always shown */}
              {summary && (
                <p
                  className="text-[12px] text-[#666] leading-relaxed line-clamp-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {summary}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
