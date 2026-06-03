export default function Products() {
  const products = [
    { id: 1, name: 'Multivitamins', category: 'Supplements', price: 'PHP 299', marker: 'MV', description: 'Essential daily nutrition for the whole family.' },
    { id: 2, name: 'Pain Relief', category: 'Over-the-Counter', price: 'PHP 149', marker: 'PR', description: 'Fast-acting formula for everyday discomfort.' },
    { id: 3, name: 'Cough Syrup', category: 'Cold & Cough', price: 'PHP 89', marker: 'CS', description: 'Soothe and calm a persistent throat irritation.' },
    { id: 4, name: 'First Aid Kit', category: 'Medical Supplies', price: 'PHP 499', marker: 'FA', description: 'Complete home care essentials in one kit.' },
    { id: 5, name: 'Sanitizer Gel', category: 'Hygiene', price: 'PHP 99', marker: 'SG', description: 'Kills 99.9% of germs without drying skin.' },
    { id: 6, name: 'Face Masks', category: 'Protection', price: 'PHP 199', marker: 'FM', description: '3-ply premium quality, comfortable all day.' },
  ];

  return (
    <section id="products" className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-emerald-700" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Featured Products
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-emerald-700 tracking-tight leading-tight">
              Everyday essentials,<br />
              <span className="text-stone-400 font-normal italic">carefully chosen.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="text-[13px] font-medium text-stone-500 hover:text-stone-900 border-b border-stone-300 hover:border-stone-700 pb-0.5 transition-all self-start md:self-auto whitespace-nowrap"
          >
            View all products →
          </a>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-100">
          {products.map((product) => (
            <article
              key={product.id}
              className="bg-white p-8 hover:bg-[#FAFAF8] transition-colors duration-300 group cursor-pointer"
            >
              {/* Marker badge */}
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-stone-50 border border-stone-100 text-[11px] font-bold text-stone-400 mb-6 group-hover:bg-emerald-50 group-hover:border-emerald-100 group-hover:text-emerald-700 transition-all duration-300">
                {product.marker}
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400 mb-2">
                {product.category}
              </p>
              <h3 className="text-[19px] font-semibold text-stone-900 mb-2 tracking-tight">
                {product.name}
              </h3>
              <p className="text-[13px] text-stone-400 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold text-stone-900">{product.price}</span>
                <button className="text-[12px] font-medium text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5 transition-colors group/btn">
                  Details
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover/btn:translate-x-0.5 transition-transform">
                    <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}