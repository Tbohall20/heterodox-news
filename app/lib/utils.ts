export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getFaviconUrl(sourceUrl: string): string {
  try {
    const url = new URL(sourceUrl);
    return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=32`;
  } catch {
    return '';
  }
}

export function leanHoverColor(lean: string): string {
  if (lean === 'left')   return '#1a56db';   // blue
  if (lean === 'right')  return '#b91c1c';   // red
  return '#C8860A';                           // amber = center / our brand
}

export function leanDotColor(lean: string): string {
  if (lean === 'left')  return 'bg-blue-600';
  if (lean === 'right') return 'bg-red-700';
  return 'bg-amber-600';  // center
}

export function leanLabel(lean: string): string {
  if (lean === 'left') return 'Left';
  if (lean === 'right') return 'Right';
  return 'Center';
}

export function leanTextClass(lean: string): string {
  if (lean === 'left') return 'text-blue-600';
  if (lean === 'right') return 'text-red-700';
  return 'text-purple-600';
}
