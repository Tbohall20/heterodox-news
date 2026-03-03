'use client';

import React from 'react';
import HeterodoxLogo from './HeterodoxLogo';

export default function SubscribeBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="border-2 border-[#C8192A] flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-[#FFFBF3]">
        <HeterodoxLogo />
        <div className="text-center sm:text-left flex-1 px-4">
          <p
            className="text-[13px] font-black text-[#1a2744] uppercase tracking-[0.15em]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Stay Informed. Stay Independent.
          </p>
          <p className="text-[12px] text-[#666] mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
            News from every angle — left, right, and center. No algorithm. No agenda.
          </p>
        </div>
        <a
          href="#"
          className="flex-shrink-0 text-white text-[11px] font-black px-6 py-3 uppercase tracking-[0.15em] transition-colors"
          style={{ backgroundColor: '#C8192A', fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#A01020')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#C8192A')}
        >
          Subscribe Free
        </a>
      </div>
    </section>
  );
}
