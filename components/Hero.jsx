'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Roboto } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';


const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

// tiny classNames helper so you don't need an external package
function classNames(...vals) {
  return vals.filter(Boolean).join(' ');
}

const Hero = ({ isAdminPage = false }) => {
  const images = ['/hero1.png', '/heroii.jpg', '/heroIII.jpg'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [isFading, setIsFading] = useState(false);
  const pausedRef = useRef(false);
  const fadeDuration = 900; // ms
  const intervalMs = 1500; // ms
  const intervalRef = useRef(null);

  // start / restart autoplay interval (uses functional state updates)
  useEffect(() => {
    function startInterval() {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentIndex((cur) => {
          setPrevIndex(cur);
          const next = (cur + 1) % images.length;
          setIsFading(true);
          // turn off fading after fadeDuration
          setTimeout(() => setIsFading(false), fadeDuration);
          return next;
        });
      }, intervalMs);
    }

    startInterval();
    return () => clearInterval(intervalRef.current);
    // images.length is stable (shouldn't change runtime); keep effect simple
  }, [images.length]);

  // pause on hover helpers
  const handleMouseEnter = () => {
    pausedRef.current = true;
    clearInterval(intervalRef.current);
  };
  const handleMouseLeave = () => {
    pausedRef.current = false;
    // restart interval
    intervalRef.current = setInterval(() => {
      setCurrentIndex((cur) => {
        setPrevIndex(cur);
        const next = (cur + 1) % images.length;
        setIsFading(true);
        setTimeout(() => setIsFading(false), fadeDuration);
        return next;
      });
    }, intervalMs);
  };

  return (
    <section
      id="hero"
      data-bg="dark"
      className="relative w-full h-screen overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero slideshow"
    >
      {/* Previous Image (fading out) */}
      {prevIndex !== null && (
        <Image
          key={`prev-${prevIndex}`}
          src={images[prevIndex]}
          alt="Previous slide"
          fill
          sizes="100vw"
          className={classNames(
            'absolute inset-0 object-cover transition-opacity duration-1000',
            'object-[center_top] md:object-center',
            isFading ? 'opacity-100' : 'opacity-0'
          )}
          priority={false}
        />
      )}

      {/* Current Image (fading in) */}
      <Image
        key={`current-${currentIndex}`}
        src={images[currentIndex]}
        alt="Current slide"
        fill
        sizes="100vw"
        className={classNames(
          'absolute inset-0 object-cover transition-opacity duration-1000',
          'object-[center_top] md:object-center',
          isFading ? 'opacity-0' : 'opacity-100'
        )}
        priority
      />

      {/* Dark overlay for stronger contrast */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* ===== MOBILE LAYOUT (default) =====
          Show this on small screens only; desktop keeps your original grid below.
      */}
      <div className="relative z-20 px-6 h-full flex flex-col items-center justify-center md:hidden">
        <div className="w-full max-w-[720px]">
          <h1 className="text-white font-extrabold text-center leading-tight tracking-tight mt-[-30px]">
            <span className="block text-[42px] leading-[60px] mb-4 sm:text-[48px] sm:leading-[52px]">
              Custom car
            </span>
            <span className="block text-[42px] leading-[60px] sm:text-[48px] mb-4 sm:leading-[52px]">
              audio, security
            </span>
            <span className="block text-[40px] leading-[60px] mb-4 sm:text-[48px] sm:leading-[52px]">
              and fabrication
            </span>
            <span className="block text-red-600 text-[36px] mb-4 sm:text-[40px] mt-3">
              built with
            </span>
            <span className="block text-red-600 text-[36px] mb-4 sm:text-[40px]">
              precision
            </span>
          </h1>

          <div className="mt-6">
            <Link
              href="/#contact"
              className="block mx-auto w-full max-w-[520px] mb-6 text-center rounded-full bg-red-600 text-white text-lg mt-14 font-semibold px-6 py-4 shadow hover:bg-red-700 transition"
            >
              Contact Us
            </Link>
          </div>

          <p className={` ${roboto.className} mt-4 mb-4 text-white/90 text-md max-w-md line-clamp-2`}>
            To be the trusted leader in vehicle integrations, known for innovation,
            craftsmanship, and customer care.
          </p>
        </div>

        {/* floating card centered near bottom (mobile) */}
        <div className="absolute left-1/2 bottom-28 transform -translate-x-1/2 z-30">
          <div className="w-[260px] bg-[#EDE1D1] shadow-lg p-3 flex items-center gap-3">
            <div className="w-24 h-10 overflow-hidden flex-shrink-0">
              <Image src="/thumb1.png" alt="thumb" width={80} height={60} className="object-cover" />
            </div>

            <div className="flex-2">
              <p className="text-xs text-[#BA312BCC] mt-1">5k+ Customers enjoy our services</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
              +
            </div>
          </div>
        </div>
      </div>

      {/* ===== DESKTOP LAYOUT (unchanged) =====
      */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 h-full hidden md:flex items-center">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-6">
            {/* Left column: big headline + CTA */}
            <div className="md:col-span-7 md:ml-[-70px] lg:col-span-6">
              <h1 className="text-white font-extrabold leading-tight text-4xl whitespace-nowrap mb-4 sm:text-5xl md:text-6xl max-w-xl drop-shadow-md">
                <span className="block">Custom car audio,</span>
                <span className="block">security and fabrication</span>
                <span className="block text-red-600 mt-2">built with precision</span>
              </h1>

              

              <div className="mt-8">
                <Link
                  href="/#contact"
                  className="inline-block rounded-full bg-red-600 text-white px-6 py-3 font-medium shadow hover:bg-red-800 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right column: floating card*/}
            <div className="md:col-span-5 mr-16 lg:col-span-6 flex justify-end items-start">
              <div className="mb-6  mt-20 md:mb-10 md:mt-20 relative">
                <div className="hidden md:block mb-4 md:mb-6 w-[18rem] md:w-64 lg:w-72">
                  <p className={`${roboto.className} mt-4 whitespace-nowrap text-white/90 max-w-xs leading-snug`}>
                    To be the trusted leader in vehicle integrations, known for <br /> innovation,
                    craftsmanship, and customer care.
                  </p>
                </div>

                {/* floating card */}
                <div className="w-64 md:w-72 bg-[#EDE1D1] rounded-xl shadow-lg p-3 flex items-center gap-3">
                  <div className="w-16 h-12 rounded-md overflow-hidden flex-shrink-0">
                    {/* small photo */}
                    <Image src="/thumb1.png" alt="thumb" width={64} height={48} className="object-cover" />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm text-slate-800 font-medium">5k+ Customers enjoy</p>
                    <p className="text-xs text-slate-600 mt-1">our services</p>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">+</div>
                </div>

                
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default Hero;
