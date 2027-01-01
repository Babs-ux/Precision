'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Montserrat_Alternates } from 'next/font/google';
import { AlignJustify, MoveUpRight } from 'lucide-react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetClose,
} from '@/components/ui/sheet';

import ScheduleForm from '@/components/ScheduleForm';

const mont_alt = Montserrat_Alternates({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export default function Navbar() {
  const nav = [
    { label: 'Home', href: '/#home' },
    { label: 'About Us', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Projects', href: '/#projects' },
  ];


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

  // Contact modal state 
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isContactMounted, setIsContactMounted] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    if (isContactOpen) {
      setIsContactMounted(true);
      const frame = window.requestAnimationFrame(() => setIsContactVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    setIsContactVisible(false);
    const timeout = window.setTimeout(() => setIsContactMounted(false), 200);
    return () => window.clearTimeout(timeout);
  }, [isContactOpen]);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Prevent background scroll while modal is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isContactOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isContactOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isContactOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') setIsContactOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isContactOpen]);

  // build mailto href from form data (used by mobile contact sheet)
  const mailtoHref = (() => {
    const to = 'hello@precision.com';
    const subject = encodeURIComponent(contactName ? `${contactName} — Inquiry` : 'Website inquiry');
    let body = contactMessage || '';
    if (contactEmail) body = `Reply to: ${contactEmail}\n\n${body}`;
    return `mailto:${to}?subject=${subject}&body=${encodeURIComponent(body)}`;
  })();

  function handleAnchorClick(e, href) {
    // if it's an in-page hash ("/#id" or "#id")
    const hash = href.includes('#') ? href.split('#')[1] : null;
    if (hash) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // update URL without reload
        history.replaceState(null, '', `/#${hash}`);
      } else {
        window.location.href = href;
      }
    }
  }

  return (
    <>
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
                <Link key={item.href} href={item.href} className={linkColorClass} onClick={(e) => handleAnchorClick(e, item.href)}>
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* right column: CTA + mobile menu trigger */}
            <div className="flex items-center gap-4">
              {/* Desktop Contact: open modal (now opens Scheduler) */}
              <button
                onClick={() => setIsContactOpen(true)}
                className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-red-600 text-white text-sm font-semibold shadow-sm sm:w-full hover:bg-red-700 transition"
                aria-haspopup="dialog"
              >
                Schedule Appointment <MoveUpRight />
              </button>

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
                      {/* Keep contact link on mobile sheet that opens the small contact sheet */}
                      <SheetClose asChild>
                        <button
                          onClick={() => setIsContactOpen(true)}
                          className="text-lg font-medium text-slate-900 hover:text-red-500 transition"
                        >
                          Contact Us
                        </button>
                      </SheetClose>
                    </nav>

                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OUTER MODAL: show Scheduler when isContactOpen is true */}
      {isContactMounted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scheduler-title"
          aria-hidden={!isContactOpen}
          className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
            isContactVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsContactOpen(false)}
          />

          {/* modal container (desktop large) */}
          <div
            className="
              relative
              w-full h-full
              md:h-auto md:max-w-6xl
              bg-transparent
              md:rounded-lg
              z-10
              overflow-y-auto
              transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none
            "
            style={{
              opacity: isContactVisible ? 1 : 0,
              transform: isContactVisible ? 'translateY(0) scale(1)' : 'translateY(0.5rem) scale(0.98)',
            }}
          >
            {/* render the Scheduler component here; pass a callback to close the parent overlay after successful scheduling */}
            <div className="p-0 md:p-4 bg-transparent min-h-screen md:min-h-0">
              <ScheduleForm userId={undefined} onParentClose={() => setIsContactOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* MOBILE  Modal / Quick Sheet (unchanged) */}
      {/* This remaiContactns the small contact sheet used for mobile and alternative contact; you can remove if you want */}
      {!isContactOpen && (
        // keep nothing here; existing mobile sheet is handled by Sheet component above
        null
      )}
    </>
  );
}
