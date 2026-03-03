export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1a2744] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Privacy Policy</h1>
        <div className="h-1 w-16 mb-8" style={{ backgroundColor: '#C8192A' }} />
        <p className="text-[13px] text-[#888] mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>Last updated: March 2026</p>
        <div className="space-y-6 text-[15px] text-[#333] leading-relaxed" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
          <p>Heterodox Media does not sell or share your personal data with third parties. We collect only what is necessary to deliver our service.</p>
          <p>We may use analytics tools to understand how readers engage with our content. No personally identifiable information is stored without your consent.</p>
          <p>Cookies may be used for session management and basic analytics. You can disable cookies in your browser settings at any time.</p>
          <p>For questions about your data, contact us at contact@heterodox.media.</p>
        </div>
        <div className="mt-10">
          <a href="/" className="text-[#C8192A] font-bold uppercase tracking-wider text-sm hover:underline" style={{ fontFamily: "'Inter', sans-serif" }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
