'use client';

import React from 'react';
import type { Article } from '@/app/lib/aggregator';

interface BreakingNewsTickerProps {
  articles: Article[];
}

export default function BreakingNewsTicker({ articles }: BreakingNewsTickerProps) {
  const items = articles.slice(0, 15);
  if (items.length === 0) return null;

  const doubled = [...items, ...items];

  return (
    <div className="border-y border-[#C8192A]/25 bg-white">
      <div className="max-w-7xl mx-auto flex items-stretch">
        {/* LIVE badge */}
        <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2" style={{ backgroundColor: '#C8192A' }}>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span
            className="text-white text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            LIVE
          </span>
        </div>

        {/* Divider */}
        <div className="w-px bg-[#C8192A]/30 flex-shrink-0" />

        {/* Scrolling track */}
        <div className="flex-1 overflow-hidden relative py-2">
          <div className="ticker-track">
            {doubled.map((article, i) => (
              <span key={`${article.id}-${i}`} className="inline-flex items-center">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#222222] hover:text-[#C8192A] transition-colors cursor-pointer px-3 whitespace-nowrap"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {article.title}
                </a>
                <span className="mx-2 text-[#C8192A]/50 text-xs select-none">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
