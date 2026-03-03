import React from 'react';
import type { Article } from '@/app/lib/aggregator';
import CategorySection from './CategorySection';

interface CategoryGridLayoutProps {
  articlesByCategory: Record<string, Article[]>;
}

export default function CategoryGridLayout({ articlesByCategory }: CategoryGridLayoutProps) {
  // Deduplicate sections — news appears twice but slice differently
  const sectionsUnique = [
    { key: 'News',          label: 'Breaking News',  color: '#C8860A', max: 5, start: 0 },
    { key: 'Politics',      label: 'Politics',       color: '#1a2744', max: 5, start: 0 },
    { key: 'News',          label: 'News',           color: '#C8860A', max: 5, start: 5 },
    { key: 'Entertainment', label: 'Entertainment',  color: '#C8860A', max: 5, start: 0 },
    { key: 'Business',      label: 'Business',       color: '#1a2744', max: 5, start: 0 },
    { key: 'Technology',    label: 'Technology',     color: '#1a2744', max: 5, start: 0 },
  ];

  return (
    <section className="bg-white border-t border-[#e5e5e5]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectionsUnique.map((section, i) => {
            const articles = (articlesByCategory[section.key] || []).slice(
              section.start,
              section.start + section.max
            );
            if (articles.length === 0) return null;
            return (
              <CategorySection
                key={`${section.key}-${i}`}
                title={section.label}
                articles={articles}
                accentColor={section.color}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
