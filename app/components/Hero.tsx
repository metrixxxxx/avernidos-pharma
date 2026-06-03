import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-[#F7F5F0] overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #2d4a3e 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Accent circle */}
      <div className="absolute top-24 right-[8%] w-[480px] h-[480px] rounded-full border border-emerald-700/10" />
      <div className="absolute top-32 right-[10%] w-[360px] h-[360px] rounded-full border border-emerald-700/8" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image
          src="/avernido.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center mix-blend-multiply"
          priority
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 py-32">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-px bg-emerald-700" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Trusted since 2015
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-[68px] font-semibold text-stone-900 leading-[1.08] tracking-[-0.02em] mb-8">
            Pharmacy care,{' '}
            <span className="text-emerald-700 italic font-normal">done right.</span>
          </h1>

          {/* Subtext */}
          <p className="text-[17px] text-stone-500 leading-relaxed mb-12 max-w-xl font-light">
            Quality medicines, wellness essentials, and licensed pharmacist support — everything your family needs, under one roof.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <a
              href="#products"
              className="inline-flex items-center gap-3 bg-emerald-700 hover:bg-emerald-800 text-white text-[14px] font-medium px-8 py-4 rounded-full transition-all duration-300 group"
            >
              Browse Products
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="group-hover:translate-x-0.5 transition-transform"
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-stone-700 hover:text-stone-900 text-[14px] font-medium py-4 border-b border-stone-300 hover:border-stone-700 transition-all duration-300"
            >
              Talk to a pharmacist
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-24 pt-10 border-t border-stone-200 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { value: '10+', label: 'Years serving' },
            { value: '10K+', label: 'Happy customers' },
            { value: '500+', label: 'Products stocked' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-semibold text-stone-900 tracking-tight">{stat.value}</div>
              <div className="text-[12px] text-stone-400 mt-1 uppercase tracking-wide font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
