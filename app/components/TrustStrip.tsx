export default function TrustStrip() {
  const badges = [
    { label: 'Licensed Pharmacists', icon: '◆' },
    { label: 'Genuine Products', icon: '◆' },
    { label: 'Secure Transactions', icon: '◆' },
    { label: 'Fast Service', icon: '◆' },
  ];

  return (
    <section className="bg-emerald-700 py-5">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-6">
          {badges.map((badge, i) => (
            <div key={badge.label} className="flex items-center gap-3">
              <span className="text-emerald-700 text-[8px]">{badge.icon}</span>
              <span className="text-[12px] font-medium text-white/90 uppercase tracking-[0.12em]">
                {badge.label}
              </span>
              {i < badges.length - 1 && (
                <span className="hidden md:block text-emerald-500/50 text-xs ml-3">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}