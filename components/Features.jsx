// components/Features.jsx
import React, { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "/audio-1.png",
    title: "Custom Sound",
    subtitle: "Custom audio built to sound and look incredible.",
    cta: { label: "Contact Us", href: "/Contact" },
  },
  {
    id: 2,
    image: "/audio-2.png",
    title: "Smart Car Tech",
    subtitle: "Stay connected, secure, and in control with seamless integrations.",
    cta: { label: "Get a Quote", href: "/Contact" },
  },
  {
    id: 3,
    image: "/audio-3.jpg",
    title: "Smart Integrations",
    subtitle: "From touchscreens to security systems, you stay connected.",
    cta: { label: "Contact Us", href: "/Contact" },
  },
];

export default function Features() {
  const [index, setIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const current = slides[index];

  // wrap-around helpers
  const prev = () => {
    // trigger fade-out then change index
    setIsFading(true);
    setTimeout(() => {
      setIndex((i) => (i - 1 + slides.length) % slides.length);
      setIsFading(false);
    }, 900);
  };

  const next = () => {
    setIsFading(true);
    setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
      setIsFading(false);
    }, 900);
  };

  // keyboard navigation (keeps behavior simple)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []); // no dependency on isFading to allow repeated keys

  return (
    <section data-bg="light" id="services" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      {/* Heading + lead */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Driven by Precision
        </h2>
        <p className="mt-4 text-lg md:text-xl font-semibold text-[#494949BF] max-w-3xl mx-auto leading-snug">
          Smart Car Tech, stay connected, secure, and in control with seamless <br />
          <span className="text-[#B69D71CC]">
            integrations that bring together audio, security, and custom features
            for a truly modern driving experience.
          </span>
        </p>
      </div>

      {/* One-feature view (no sliding track) */}
      <div className="relative">
        <div
          key={current.id}
          className={`transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] ${
            isFading ? "opacity-10" : "opacity-100"
          }`}
          aria-live="polite"
        >
          <div className="md:flex md:items-center md:gap-10">
            {/* LEFT: Image */}
            <div className="relative md:flex-shrink-0 md:w-[700px] md:h-[420px] rounded-2xl overflow-hidden mx-auto md:mx-0">
              <div className="w-full h-64 md:h-[420px] relative">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  style={{ objectFit: "cover" }}
                  priority={current.id === 1}
                />
              </div>

              {/* Prev / Next arrows over the image */}
              <button
                onClick={prev}
                aria-label="Previous feature"
                className="absolute left-4 md:left-6 bottom-4 md:bottom-6 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/80 flex items-center justify-center bg-black/30 text-white hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  className="w-4 h-4 md:w-5 md:h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 16L6 10l6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                onClick={next}
                aria-label="Next feature"
                className="absolute right-4 md:right-6 bottom-4 md:bottom-6 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/80 flex items-center justify-center bg-black/30 text-white hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  className="w-4 h-4 md:w-5 md:h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* RIGHT: Content */}
            <div className="mt-6 md:mt-0 md:flex-1 md:pr-10">
              <h3 className="text-3xl md:text-5xl font-extrabold text-gray-800">{current.title}</h3>
              <p className="mt-4 text-gray-600 text-base md:text-lg text-justify">{current.subtitle}</p>

              <div className="mt-8">
                <a
                  href={current.cta.href}
                  className="inline-block bg-rose-600 text-white rounded-full px-6 py-3 text-sm font-medium shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-300"
                >
                  {current.cta.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
