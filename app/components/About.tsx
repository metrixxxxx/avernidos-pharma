'use client';

import { useEffect, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('about-section');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div
            id="about-section"
            className={`transition-all duration-1000 ${
  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-emerald-700">Avernidos</span> Pharmacy
            </h2>

            <p className="text-lg text-gray-600 mb-5 leading-relaxed">
              Since 2015, Avernidos Pharmacy has been at the heart of our community&apos;s healthcare needs. What started as a small neighborhood pharmacy has grown into a trusted healthcare partner serving thousands of families.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe that quality healthcare should be accessible to everyone. Our commitment to excellence, combined with our licensed pharmacists&apos; expertise, ensures that you receive the best pharmaceutical services every single time.
            </p>

            {/* Values */}
            <div className="space-y-4 mb-8">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Quality First</h4>
                  <p className="text-gray-600">Every product is authenticated and quality-checked</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Customer Care</h4>
                  <p className="text-gray-600">Your health and satisfaction are our top priorities</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Community Trust</h4>
                  <p className="text-gray-600">Building lasting relationships through integrity</p>
                </div>
              </div>
            </div>

            <button className=" bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg">
              Learn Our Story
            </button>
          </div>

          {/* Right Visual */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              {/* Main Card */}
              <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl shadow-lg p-8 md:p-12 border border-green-100">
                <div className="space-y-8">
                  {/* Stat 1 */}
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-4xl font-bold text-green-600 mb-2">10+</div>
                    <p className="text-gray-600 font-semibold">Years of Service</p>
                  </div>

                  {/* Stat 2 */}
                  <div className="text-center p-6 bg-green-100 rounded-2xl hover:shadow-md transition-shadow">
                    <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
                    <p className="text-gray-700 font-semibold">Happy Customers</p>
                  </div>

                  {/* Stat 3 */}
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
                    <p className="text-gray-600 font-semibold">Quality Products</p>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-green-200 to-green-100 rounded-3xl blur-2xl opacity-20 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
