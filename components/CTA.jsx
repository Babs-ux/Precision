//Second CTA for some reason 
import React from "react";
import Image from "next/image";

export default function CTA({
  imageSrc = "/heroIV.png",
  title = "Ready to upgrade your ride?",
  subtitle = "Whether you're looking for deeper sound, stronger security, or custom fabrication, we've got you covered.",
  ctaLabel = "Contact Us",
  ctaHref = "/contact",
}) {
  return (
    <section data-bg="dark" className="relative w-full">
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
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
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
              {/* Desktop / tablet: smaller centered button.
                  Mobile: large full-width pill */}
              <a
                href={ctaHref}
                aria-label={ctaLabel}
                className="inline-block px-8 py-3 md:px-8 md:py-3 rounded-full bg-rose-600 text-white font-medium text-sm sm:text-base shadow-md hover:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-rose-300
                           w-full sm:w-auto md:w-auto md:inline-block
                           max-w-[360px] mx-auto block text-center"
                // The utility above uses w-full on small screens and auto on larger screens
              >
                <span className="block md:inline">{ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
