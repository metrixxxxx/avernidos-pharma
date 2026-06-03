'use client';

import { MouseEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollAnimationRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollAnimationRef.current) {
        window.cancelAnimationFrame(scrollAnimationRef.current);
      }
    };
  }, []);

  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;

    event.preventDefault();
    setIsMenuOpen(false);

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    if (scrollAnimationRef.current) {
      window.cancelAnimationFrame(scrollAnimationRef.current);
    }

    const headerOffset = 88;
    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const distance = targetY - startY;
    const duration = Math.min(900, Math.max(450, Math.abs(distance) * 0.45));
    let startedAt: number | null = null;

    const easeInOutCubic = (progress: number) =>
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    const animateScroll = (currentTime: number) => {
      startedAt ??= currentTime;
      const elapsed = currentTime - startedAt;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * easedProgress);

      if (progress < 1) {
        scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);
      } else {
        scrollAnimationRef.current = null;
      }
    };

    scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);

    window.history.pushState(null, '', href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-emerald-50 backdrop-blur-md border-b border-stone-100 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex h-[68px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-28 overflow-hidden rounded-md bg-emerald-700 shadow-sm">
              <Image
                src="/avernido.jpg"
                alt="Avernido Pharmacy logo"
                fill
                sizes="112px"
                className="object-cover object-center"
                priority
              />
            </div>
            <span className="sr-only">
              Avernido Pharmacy
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="text-[13px] font-medium text-stone-500 hover:text-stone-900 transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, '#contact')}
              className="text-[13px] font-medium text-stone-500 hover:text-stone-900 transition-colors"
            >
              Get in touch
            </a>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              Call Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-stone-600"
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`h-px bg-stone-800 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`h-px bg-stone-800 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-px bg-stone-800 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-stone-100 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="block py-3 text-[14px] font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="tel:+15551234567"
                className="inline-flex bg-emerald-700 text-white text-[13px] font-medium px-6 py-3 rounded-full"
              >
                Call Us
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
