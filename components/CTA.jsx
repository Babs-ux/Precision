'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import ContactModal from '@/components/ui/ContactModal'; // update path if your modal lives elsewhere

export default function CTA({
  imageSrc = "/heroIV.png",
  title = "Ready to upgrade your ride?",
  subtitle = "Whether you're looking for deeper sound, stronger security, or custom fabrication, we've got you covered.",
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section data-bg="dark" id="cta" className="relative w-full">
        {/* Background image (fills container) */}
        <div className="absolute inset-0 -z-10">
          <Image
            src={imageSrc}
            alt=""
            fill
            style={{ objectFit: "cover" }}
            sizes="100vw"
            priority
          />
          {/* dark overlay to increase contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/70 backdrop-md py-5"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="flex items-center justify-center">
            <div className="text-center max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                {title}
              </h2>

              <p className="mt-3 text-sm sm:text-base md:text-md text-white/85 max-w-2xl mx-auto">
                {subtitle}
              </p>

              {/* CTA button */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-block bg-red-600 hover:bg-red-700 text-white rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
