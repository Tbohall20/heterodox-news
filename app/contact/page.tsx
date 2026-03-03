export default function ContactPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1a2744] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Contact</h1>
        <div className="h-1 w-16 mb-8" style={{ backgroundColor: '#C8192A' }} />
        <p className="text-[16px] text-[#333] leading-relaxed mb-6" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          For press inquiries, editorial questions, or partnership opportunities, reach us at:
        </p>
        <p className="text-[16px] font-bold text-[#1a2744]" style={{ fontFamily: "'Inter', sans-serif" }}>contact@heterodox.media</p>
        <div className="mt-10">
          <a href="/" className="text-[#C8192A] font-bold uppercase tracking-wider text-sm hover:underline" style={{ fontFamily: "'Inter', sans-serif" }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
