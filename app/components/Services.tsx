'use client';

import { useEffect, useRef, useState } from 'react';

export default function Services() {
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

  const services = [
    {
      id: 1,
      title: 'Prescription Services',
      description: 'Expert pharmacists to fill and verify your prescriptions with utmost care',
      icon: '📋',
      features: ['Fast processing', 'Accurate dispensing', 'Expert guidance'],
    },
    {
      id: 2,
      title: 'Over-the-Counter Medicines',
      description: 'Wide range of OTC medications for common ailments and wellness',
      icon: '💊',
      features: ['Quality assured', 'Affordable prices', 'Expert advice'],
    },
    {
      id: 3,
      title: 'Health & Wellness Products',
      description: 'Complete range of supplements, vitamins, and wellness products',
      icon: '🌿',
      features: ['Natural options', 'Premium brands', 'Certified genuine'],
    },
    {
      id: 4,
      title: 'Health Consultations',
      description: 'Professional guidance from our qualified pharmacists',
      icon: '⚕️',
      features: ['Licensed experts', 'Personalized advice', 'Follow-up support'],
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-emerald-700">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive pharmaceutical services tailored to your health needs
          </p>
        </div>

        {/* Services Grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              data-index={index}
              className={`p-6 md:p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-500 border border-green-100 group cursor-pointer
                ${visibleCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              {/* Icon */}
              <div className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-5">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <button className="mt-6 text-green-600 hover:text-green-700 font-semibold flex items-center gap-2 transition-colors">
                Learn More
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
