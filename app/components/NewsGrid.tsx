'use client';

import React, { useState, useMemo } from 'react';
import type { Article } from '@/app/lib/aggregator';
import ArticleCard from './ArticleCard';

interface NewsGridProps {
  articles: Article[];
  initialLean?: string;
}

const TABS = [
  { label: 'Politics +', value: 'Politics' },
  { label: 'Entertainment +', value: 'Entertainment' },
  { label: 'Business +', value: 'Business' },
  { label: 'Technology +', value: 'Technology' },
];

const LEAN_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
  { label: 'Center', value: 'center' },
];

const PAGE_SIZE = 20;

export default function NewsGrid({ articles, initialLean = 'all' }: NewsGridProps) {
  const [activeTab, setActiveTab] = useState('Politics');
  const [leanFilter, setLeanFilter] = useState(initialLean);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = articles;
    if (leanFilter !== 'all') {
      result = result.filter((a) => a.lean === leanFilter);
    }
    result = result.filter((a) => a.category === activeTab);
    return result;
  }, [articles, leanFilter, activeTab]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Category Tabs */}
      <div className="flex items-center gap-0 border-b-2 border-[#C8192A] mb-6">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => {
              setActiveTab(tab.value);
              setPage(1);
            }}
            className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
              activeTab === tab.value
                ? 'text-white'
                : 'bg-white text-[#1a2744] hover:bg-gray-50'
            }`}
            style={activeTab === tab.value ? { backgroundColor: '#C8192A', fontFamily: "'Inter', sans-serif" } : { fontFamily: "'Inter', sans-serif" }}
          >
            {tab.label}
          </button>
        ))}

        {/* Lean filter — pushed right */}
        <div className="ml-auto flex items-center gap-2 pb-1">
          <span className="text-[10px] text-[#999] uppercase tracking-wide">Filter:</span>
          {LEAN_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setLeanFilter(f.value);
                setPage(1);
              }}
              className={`text-[10px] px-2 py-0.5 uppercase tracking-wide font-semibold border transition-colors ${
                leanFilter === f.value
                  ? f.value === 'left'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : f.value === 'right'
                    ? 'bg-red-700 text-white border-red-700'
                    : f.value === 'center'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-[#1a2744] text-white border-[#1a2744]'
                  : 'bg-white text-[#666] border-gray-300 hover:border-gray-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {visible.length === 0 ? (
        <div className="text-center py-12 text-[#999]">
          <p className="text-lg font-serif">No articles found for this filter.</p>
          <p className="text-sm mt-2">Try a different category or lean filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visible.map((article) => (
            <ArticleCard key={article.id} article={article} variant="image-top" />
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="text-center mt-8">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="text-white text-[11px] font-bold px-8 py-3 uppercase tracking-[0.15em] transition-colors duration-200 hover:opacity-90"
            style={{ backgroundColor: '#C8192A', fontFamily: "'Inter', sans-serif" }}
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
}
