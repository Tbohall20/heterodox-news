import React from 'react';

export default function TopBar() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  return (
    <div style={{ backgroundColor: '#1a2744' }} className="py-1.5 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.18em]" style={{ fontFamily: "'Inter', sans-serif" }}>
          {today}
        </p>
        <p className="text-[10px] text-gray-400 italic" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          News That Matters — From Every Angle
        </p>
      </div>
    </div>
  );
}
