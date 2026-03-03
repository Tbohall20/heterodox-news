'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const NAV_LINKS = [
  { label: 'BREAKING NEWS', href: '/' },
  { label: 'POLITICS',      href: '/?category=politics' },
  { label: 'NEWS',          href: '/?category=news' },
  { label: 'ENTERTAINMENT', href: '/?category=entertainment' },
  { label: 'BUSINESS',      href: '/?category=business' },
  { label: 'TECHNOLOGY',    href: '/?category=technology' },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="sticky top-0 z-50 shadow-lg" style={{ backgroundColor: '#1a2744' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-16 gap-6">
          <a href="/" className="flex-shrink-0 flex items-center">
            <Image src="/logo-main.jpg" alt="Heterodox Media" width={160} height={48} className="h-10 w-auto object-contain" priority />
          </a>
          <div className="hidden md:block w-px h-6 bg-white/20 flex-shrink-0" />
          <div className="hidden md:flex items-center gap-0 flex-1">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}
                className="px-3 py-0.5 text-[11px] font-bold text-white/80 hover:text-white hover:bg-white/10 transition-colors tracking-[0.14em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <div className="relative">
              <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="text-white/70 hover:text-white transition-colors p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-9 w-64 bg-white border border-gray-200 shadow-xl z-50">
                  <input type="text" autoFocus value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search headlines..." className="w-full px-3 py-2 text-sm text-[#111] outline-none"
                    style={{ fontFamily: "'Inter', sans-serif" }} />
                </div>
              )}
            </div>
            <button className="md:hidden text-white p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-white/20 py-2" style={{ backgroundColor: '#1a2744' }}>
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}
                className="block px-4 py-2.5 text-[12px] font-bold text-white hover:bg-white/10 transition-colors uppercase tracking-[0.15em]"
                style={{ fontFamily: "'Inter', sans-serif" }} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="h-0.5" style={{ backgroundColor: '#C8192A' }} />
    </nav>
  );
}
