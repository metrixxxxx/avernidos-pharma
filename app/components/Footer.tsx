export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    Company: ['About Us', 'Careers', 'Blog', 'Press'],
    Products: ['Medicines', 'Supplements', 'Medical Supplies', 'New Arrivals'],
    Services: ['Prescriptions', 'Consultations', 'Home Delivery', 'Health Tips'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclaimer'],
  };

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Top */}
        <div className="py-16 grid md:grid-cols-5 gap-10 border-b border-white/8">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center">
                <span className="text-white text-xs font-semibold">Av</span>
              </div>
              <span className="text-[15px] font-semibold text-white">Avernidos</span>
            </div>
            <p className="text-[12px] text-white/40 leading-relaxed mb-6">
              Your trusted partner in health and wellness since 2015.
            </p>

            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 min-w-0 bg-white/6 border border-white/10 text-white text-[12px] px-3 py-2 rounded-full placeholder:text-white/30 focus:outline-none focus:border-emerald-700 transition-colors"
              />
              <button className="bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="py-8 grid grid-cols-3 gap-6 border-b border-white/8">
          {[
            { label: 'Phone', value: '+1 (555) 123-4567' },
            { label: 'Email', value: 'hello@avernidos.com' },
            { label: 'Address', value: '123 Healthcare Street' },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30 mb-1">{item.label}</p>
              <p className="text-[13px] text-white/60">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/30">
            © {currentYear} Avernidos Pharmacy. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Licensed Pharmacists', 'Genuine Products', 'Fast Service'].map((item) => (
              <span key={item} className="text-[11px] text-white/25 uppercase tracking-wide">
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}