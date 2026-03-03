export default function TermsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1a2744] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Terms of Use</h1>
        <div className="h-1 w-16 mb-8" style={{ backgroundColor: '#C8192A' }} />
        <p className="text-[13px] text-[#888] mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>Last updated: March 2026</p>
        <div className="space-y-6 text-[15px] text-[#333] leading-relaxed" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          <p>By accessing Heterodox Media, you agree to these terms. This site is provided for informational purposes only.</p>
          <p>All content aggregated from third-party sources remains the property of their respective publishers. Heterodox Media makes no claims of ownership over syndicated content.</p>
          <p>You may not reproduce, distribute, or commercially exploit content from this site without written permission.</p>
          <p>We reserve the right to modify these terms at any time. Continued use of the site constitutes acceptance of any changes.</p>
          <p>For questions, contact us at contact@heterodox.media.</p>
        </div>
        <div className="mt-10">
          <a href="/" className="text-[#C8192A] font-bold uppercase tracking-wider text-sm hover:underline" style={{ fontFamily: "'Inter', sans-serif" }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
