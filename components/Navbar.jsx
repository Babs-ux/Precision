'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Montserrat_Alternates } from 'next/font/google';
import { AlignJustify, X } from 'lucide-react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetClose,
} from '@/components/ui/sheet';

const mont_alt = Montserrat_Alternates({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export default function Navbar() {
  const nav = [
    { label: 'Home', href: '/#home' },
    { label: 'About Us', href: '/#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
  ];

  // NEW: true when the currently-most-visible section declares data-bg="light"
  const [isLightBg, setIsLightBg] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const sections = Array.from(document.querySelectorAll('section[data-bg]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // choose the entry with the largest intersectionRatio
        let best = entries[0];
        for (const e of entries) {
          if (e.intersectionRatio > (best?.intersectionRatio ?? -1)) best = e;
        }
        if (!best) return;
        const attr = best.target.getAttribute('data-bg');
        setIsLightBg(attr === 'light');
      },
      {
        root: null,
        // use several thresholds so we can reliably determine the most visible section
        threshold: Array.from({ length: 21 }, (_, i) => i / 20),
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // link color adjusts depending on background
  const linkColorClass = isLightBg
    ? 'text-slate-800 hover:text-red-500 transition-colors'
    : 'text-white text-sm font-medium hover:text-red-500 transition-colors';

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className={`backdrop-blur-md border-b border-white/5 transition-colors duration-300 ease-in-out ${
          isLightBg ? 'bg-stone-300' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          {/* left: logo */}
          <div className="flex items-center gap-3">
            <Link href="#home" className="flex items-center gap-2">
              <div className="relative w-32 h-6">
                <span className="font-extrabold text-white tracking-tight text-lg">
                  PREC
                  <span className={`${mont_alt.className} text-[#B69B71]`}>ISION</span>
                </span>
              </div>
            </Link>
          </div>

          {/* desktop nav  */}
          <nav className="hidden md:flex items-center gap-10 mr-0 -ml-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={linkColorClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* right column: CTA + mobile menu trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-red-600 text-white text-sm font-semibold shadow-sm sm:w-full hover:bg-red-700 transition"
            >
              Contact Us
            </Link>

            {/* Mobile menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button
                    aria-label="Open menu"
                    className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-red-500 transition"
                  >
                    <AlignJustify />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-full max-w-none h-screen p-6 bg-[#FBF6F1] text-slate-900 
                            [&>button]:w-6 [&>button]:h-6 [&>button]:top-5 [&>button]:right-6 
                            [&>button>svg]:w-6 [&>button>svg]:h-6"
                >
                  {/* Header */}
                  <SheetHeader className="flex ml-[-15px] mt-[-15px] justify-between">
                    <Link href="/" className="flex  gap-2">
                      <span className="text-md font-extrabold tracking-tight">
                        PREC
                        <span className={`${mont_alt.className} text-[#B69B71]`}>ISION</span>
                      </span>
                    </Link>
                  </SheetHeader>

                  {/* Nav list */}
                  <nav className="mt-8 flex flex-col items-start gap-6 pl-1">
                    {nav.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="text-lg font-medium text-slate-900 hover:text-red-500 transition"
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
