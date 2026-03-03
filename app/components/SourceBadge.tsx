import React from 'react';
import { leanDotColor, leanLabel } from '@/app/lib/utils';

interface SourceBadgeProps {
  source: string;
  lean: string;
  showLean?: boolean;
  className?: string;
}

export default function SourceBadge({ source, lean, showLean = false, className = '' }: SourceBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${leanDotColor(lean)}`} />
      <span className="text-[10px] font-bold text-[#666] uppercase tracking-[0.12em]" style={{ fontFamily: "'Inter', sans-serif" }}>{source}</span>
      {showLean && (
        <span className="text-[10px] text-[#999] uppercase tracking-wider">({leanLabel(lean)})</span>
      )}
    </span>
  );
}
