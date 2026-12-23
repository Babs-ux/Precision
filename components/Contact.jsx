'use client';

import React from 'react';
import Link from 'next/link';

export default function Contact() {
  return (
    <section id="contact" data-bg="light" className="bg-[#FCF9F6] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Headline */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#494949B2] leading-tight mx-auto">
          <span className="block">
            Delivering precision{' '}
            <span className="inline-block align-middle mx-2 mt-[-10px]" aria-hidden>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 48 48"
                className="inline-block text-slate-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M25.812 24a1.812 1.812 0 1 1-3.624 0a1.812 1.812 0 0 1 3.624 0M8.933 20.54c2.686 2.504 6.425 4.164 10.346 4.977c-2 3.21-5.667 4.906-9.303 5.054m-.515-11.82c2.674 2.454 6.454 3.837 10.128 2.983c-2.204-3.356-3.675-7.184-3.797-10.862m16.416 26.256c-.122-3.678-1.593-7.506-3.797-10.862c3.674-.854 7.454.53 10.128 2.983m-7.969 8.775c-.147-3.636-1.843-7.303-5.053-9.303c-.813 3.921-2.473 7.66-4.977 10.346M17.43 9.976c.147 3.636 1.843 7.303 5.053 9.303c.816-3.937 2.485-7.689 5.006-10.377M10.872 32.208c3.678-.122 7.506-1.593 10.862-3.797c.854 3.674-.53 7.454-2.983 10.128M37.14 15.791c-3.682.12-7.515 1.592-10.874 3.798c-.857-3.687.54-7.482 3.01-10.158m8.757 7.998c-3.639.145-7.31 1.841-9.312 5.054c3.921.813 7.66 2.473 10.346 4.977"/>
                <path d="M39.495 24c0 8.558-6.937 15.495-15.495 15.495S8.505 32.558 8.505 24S15.442 8.505 24 8.505S39.495 15.442 39.495 24" />
                <path d="M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24" />
              </svg>
            </span>
            driven car audio, security, and custom builds trusted by drivers everywhere.
          </span>
        </h2>

        {/* CTA */}
        <div className="mt-8">
          <a
            href="tel:+1 512-350-0858"
            className="inline-block bg-red-600 hover:bg-red-700 text-white rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition"
          >
            Contact Us
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 items-start">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold text-red-600">500+</div>
            <div className="mt-2 text-sm text-slate-600">Custom installs completed with precision</div>
          </div>

          <div className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold text-red-600">99%</div>
            <div className="mt-2 text-sm text-slate-600">Clients satisfied with our audio & security solutions</div>
          </div>

          <div className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold text-red-600">100%</div>
            <div className="mt-2 text-sm text-slate-600">Projects tailored to each vehicle</div>
          </div>

          <div className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold text-red-600">10+ Years</div>
            <div className="mt-2 text-sm text-slate-600">Hands-on experience in car customization</div>
          </div>
        </div>
      </div>
    </section>
  );
}
