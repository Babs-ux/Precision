'use client';

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "/audio-1.png",
    title: "Custom Sound",
    subtitle: "Custom audio built to sound and look incredible.",
    cta: { label: "Contact Us", href: "/#cta" },
  },
  {
    id: 2,
    image: "/audio-2.jpg",
    title: "Smart Car Tech",
    subtitle: "Stay connected, secure, and in control with seamless integrations.",
    cta: { label: "Contact Us", href: "/#cta" },
  },
  {
    id: 3,
    image: "/audio-3.png",
    title: "Smart Integrations",
    subtitle: "From touchscreens to security systems, you stay connected.",
    cta: { label: "Contact Us", href: "/#cta" },
  },
];

export default function Features() {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const next = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 600); // Matches the CSS transition time
  }, [isTransitioning]);

  const prev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setIsTransitioning(false);
    }, 600);
  }, [isTransitioning]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-16 md:py-24 overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Precision Services</h2>
        <p className="mt-4 text-lg md:text-xl font-semibold text-[#494949BF] max-w-3xl mx-auto leading-snug">
          Smart Car Tech, stay connected, secure, and in control with seamless <br />
          <span className="text-[#B69D71]/75">
            integrations that bring together audio, security, and custom features
            for a truly modern driving experience.
          </span>
        </p>
      </div>

      <div className="relative min-h-[500px] md:min-h-[420px]">
        {slides.map((slide, i) => {
          const isActive = i === index;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isActive 
                  ? "opacity-100 translate-x-0 z-10" 
                  : "opacity-0 translate-x-8 z-0 pointer-events-none"
              }`}
            >
              <div className="md:flex md:items-center md:gap-10">
                {/* IMAGE CONTAINER */}
                <div className="relative md:flex-shrink-0 md:w-[700px] h-64 md:h-[420px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={i === 0}
                  />
                  
                  {/* NAV OVERLAY */}
                  <div className="absolute inset-0 flex items-end justify-between p-6 pointer-events-none">
                    <button onClick={prev} className="pointer-events-auto w-12 h-12 rounded-full border border-white/50 bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition-colors">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button onClick={next} className="pointer-events-auto w-12 h-12 rounded-full border border-white/50 bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition-colors">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                  </div>
                </div>

                {/* TEXT CONTAINER */}
                <div className={`mt-8 md:mt-0 md:flex-1 transition-all duration-700 delay-100 ease-out ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}>
                  <h3 className="text-4xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
                    {slide.title}
                  </h3>
                  <p className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="mt-10">
                    <a href={slide.cta.href} className="inline-block bg-rose-600 text-white rounded-full px-10 py-4 text-lg font-semibold shadow-lg hover:bg-rose-700 transition-transform active:scale-95">
                      {slide.cta.label}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}