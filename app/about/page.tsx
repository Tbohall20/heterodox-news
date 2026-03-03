export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1a2744] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>About Heterodox Media</h1>
        <div className="h-1 w-16 mb-8" style={{ backgroundColor: '#C8192A' }} />
        <p className="text-[16px] text-[#333] leading-relaxed mb-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          Heterodox Media is a sovereign news institution built for the intellectually curious. We aggregate and present news from across the political spectrum — left, right, and center — so you can read it all in one place and decide for yourself.
        </p>
        <p className="text-[16px] text-[#333] leading-relaxed mb-4" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          We believe in independent journalism, direct reporting, and coverage that doesn&apos;t flinch from controversy. Our editorial philosophy is simple: trust the reader.
        </p>
        <p className="text-[16px] text-[#333] leading-relaxed" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          Heterodox Media is co-founded by Tyler Bohall and Emerald Robinson.
        </p>
        <div className="mt-10">
          <a href="/" className="text-[#C8192A] font-bold uppercase tracking-wider text-sm hover:underline" style={{ fontFamily: "'Inter', sans-serif" }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
