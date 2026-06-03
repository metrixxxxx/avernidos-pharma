'use client';

import { useEffect, useRef, useState } from 'react';

export default function WhyChooseUs() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt((entry.target as HTMLElement).dataset.index || '0');
            setVisibleCards((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-index]');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const reasons = [
    {
      icon: '🎓',
      title: 'Licensed Pharmacists',
      description: 'Our team of qualified and certified pharmacists are dedicated to your health and safety.',
    },
    {
      icon: '✓',
      title: 'Genuine Medicines',
      description: 'All our medicines are sourced from authorized suppliers and verified for authenticity.',
    },
    {
      icon: '💰',
      title: 'Affordable Prices',
      description: 'Quality healthcare should be accessible. We offer competitive prices without compromising quality.',
    },
    {
      icon: '⚡',
      title: 'Fast Service',
      description: 'Quick prescription fulfillment and efficient customer service for your convenience.',
    },
    {
      icon: '🤝',
      title: 'Community Care',
      description: 'For over a decade, we have been part of your community, committed to your wellbeing.',
    },
    {
      icon: '💬',
      title: '24/7 Support',
      description: 'Round-the-clock customer support ready to assist you with any queries or concerns.',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-green-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why <span className="text-emerald-700">Choose Us?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reasons why thousands of customers trust Avernidos Pharmacy
          </p>
        </div>

        {/* Reasons Grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              data-index={index}
              className={`p-6 md:p-8 bg-white rounded-2xl shadow-sm hover:shadow-md hover:border-green-300 border border-green-100 transition-all duration-500 group
                ${visibleCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              {/* Icon */}
              <div className="text-4xl md:text-5xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                {reason.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>

              {/* Accent Line */}
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-green-500 to-transparent group-hover:w-full transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-gray-600 mb-6">Ready to experience the difference?</p>
          <button className="bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-4 md:py-5 rounded-lg font-semibold text-lg transition-all duration-300 shadow-md hover:shadow-lg">
            Start Shopping Now
          </button>
        </div>
      </div>
    </section>
  );
}
