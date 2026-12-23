// components/Footer.jsx
'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-black text-white">
      {/* Top gradient bar */}
      <div
        aria-hidden
        style={{
          height: 45,
          background: 'linear-gradient(180deg, #262010 0%, #000000 100%)',
        }}
        className="w-full"
      />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative pb-[150px] z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left - description / short blurb */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Precision Built. Custom Made. Every detail designed to fit your car and your lifestyle.</h3>
            <p className="text-sm text-slate-300 max-w-md">
              From powerful audio to advanced security, we deliver solutions that combine
              innovation, style, and reliability — all tailored to you.
            </p>

            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://www.instagram.com/precision_audioworks/"
                aria-label="Instagram"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>

              <a
                href="https://web.facebook.com/p/Precision-Soundworks-61568461132802"
                aria-label="Facebook"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M18 2h-3a4 4 0 0 0-4 4v2H8v3h3v6h3v-6h2.5l.5-3H14V6a1 1 0 0 1 1-1h3V2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                <path fill="currentColor" d="M8.5 2h2.5L11 2h-2.5zM13 2h2.5L15.5 2h-2.5zM10.5 2h5v0h-5zM8.5 2h5v0h-5zM10 2h3.5L13.5 2h-3.5z"><animate fill="freeze" attributeName="d" dur="0.8s" keyTimes="0;0.3;0.5;1" values="M8.5 2h2.5L11 2h-2.5zM13 2h2.5L15.5 2h-2.5zM10.5 2h5v0h-5zM8.5 2h5v0h-5zM10 2h3.5L13.5 2h-3.5z;M8.5 2h2.5L11 22h-2.5zM13 2h2.5L15.5 22h-2.5zM10.5 2h5v2h-5zM8.5 20h5v2h-5zM10 2h3.5L13.5 22h-3.5z;M8.5 2h2.5L11 22h-2.5zM13 2h2.5L15.5 22h-2.5zM10.5 2h5v2h-5zM8.5 20h5v2h-5zM10 2h3.5L13.5 22h-3.5z;M1 2h2.5L18.5 22h-2.5zM5.5 2h2.5L23 22h-2.5zM3 2h5v2h-5zM16 20h5v2h-5zM18.5 2h3.5L5 22h-3.5z"/></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Middle - location & contact */}
            <div className="space-y-2 md:ml-auto">
                <h4 className="text-sm font-semibold mb-0.5 text-slate-500">Location</h4>
                <p className="text-sm text-slate-200">Austin, TX & surroundings</p>

                <div className="md:mt-20 mt-6">
                    <h4 className="text-sm mb-0.5 font-semibold text-slate-500">Contact Us</h4>
                    <p className="text-sm text-slate-200">
                    <a href="tel:+15123506858" className="hover:underline">512-350-0858</a>
                    </p>
                </div>
            </div>

            {/* Right - Working hours/Email */}
            <div className="space-y-3 md:ml-auto">
                <div className="md:mb-20">
                    <h4 className="text-sm font-semibold mb-0.5 text-slate-500">Open time</h4>
                    <p className="text-sm text-slate-200">9:00am - 17:00pm</p>
                </div>

                <h4 className="text-sm font-semibold mb-0.5 text-slate-500">Email</h4>
                <p className="text-sm text-slate-200">
                    <a href="mailto:hello@precision.com" className="hover:underline">www.pmi512.com</a>
                </p>
            </div>  
        </div>
      </div>

      {/* Big watermark "Precision" for osme reason */}
        <div
        aria-hidden
        style={{ pointerEvents: 'none' }}
        className="absolute inset-x-0 bottom-0 flex justify-center z-10 overflow-hidden"
        >
            <div style={{ height: 165  }} className="w-full flex justify-center">
                <span
                className="select-none font-extrabold leading-none text-[90px] md:text-[270px] text-white/80"
                style={{
                    display: 'block',
                    lineHeight: 1,
                    letterSpacing: '-4px',
                    whiteSpace: 'nowrap',
                }}
                >
                Precision
                </span>
            </div>
        </div>

    </footer>
  );
}
