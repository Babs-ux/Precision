'use client';

import React, { useState } from 'react';
import { Roboto } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import ContactModal from '@/components/ui/ContactModal';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const Hero = ({ isAdminPage = false }) => {
  const staticHeroImage = '/bgg.png';
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Floating Card Component
  const FloatingCard = () => (
    <div className="flex w-64 md:w-72 overflow-hidden rounded-[2rem] bg-[#EDE1D1] shadow-xl">
      {/* Left Image Section */}
      <div className="relative w-24 md:w-28 min-h-[110px]">
        <Image 
          src="/thumb1.png" 
          alt="thumb" 
          fill 
          className="object-cover" 
        />
      </div>

      {/* Right Content Section */}
      <div className="flex flex-1 flex-col justify-center p-3 pl-4 relative">
        {/* Overlapping Avatars + Plus Button */}
        <div className="flex items-center mb-1">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#EDE1D1]">
                <Image src={`/avatar-${i}.jpg`} alt="User" fill className="object-cover" />
              </div>
            ))}
          </div>
          {/* Large Plus Button overlaps slightly */}
          <div className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#BA312B] text-white shadow-md border-2 border-[#EDE1D1] z-10">
            <span className="text-xl font-bold">+</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-[#BA312B] leading-tight font-bold">
          <p className="text-xs md:text-sm">5k+ Customers enjoy</p>
          <p className="text-xs md:text-sm">our services</p>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="hero"
      data-bg="dark"
      className="relative w-full h-screen overflow-hidden"
      aria-label="Hero section"
    >
      <Image
        src={staticHeroImage}
        alt="Custom car audio and fabrication background"
        fill
        sizes="100vw"
        className="absolute inset-0 object-cover object-[center_top] md:object-center"
        priority
      />

      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* ===== MOBILE LAYOUT ==== */}
      <div className="relative z-20 px-6 h-full flex flex-col items-center justify-center md:hidden">
        <div className="w-full max-w-[720px]">
          <h1 className="text-white font-extrabold text-center leading-tight tracking-tight mt-[-30px]">
            <span className="block text-[42px] leading-[60px] mb-4 sm:text-[48px] sm:leading-[52px]">Custom car</span>
            <span className="block text-[42px] leading-[60px] sm:text-[48px] mb-4 sm:leading-[52px]">audio, security</span>
            <span className="block text-[40px] leading-[60px] mb-4 sm:text-[48px] sm:leading-[52px]">and fabrication</span>
            <span className="block text-red-600 text-[36px] mb-4 sm:text-[40px] mt-3">built with</span>
            <span className="block text-red-600 text-[36px] mb-4 sm:text-[40px]">precision</span>
          </h1>

          <div className="mt-6">
            <button
              onClick={() => setIsContactOpen(true)}
              className="w-full inline-flex items-center justify-center mx-auto max-w-[520px] py-4 px-2 mb-6 text-center rounded-full bg-red-600 text-white text-lg mt-7 font-semibold hover:bg-red-700 transition"
            >
              Contact Us
            </button>
          </div>

          <p className={`${roboto.className} mt-4 mb-4 text-white/90 text-md max-w-md line-clamp-2 text-center mx-auto`}>
            To be the trusted leader in vehicle integrations, known for innovation,
            craftsmanship, and customer care.
          </p>
        </div>

        {/* Mobile Floating Card */}
        <div className="absolute left-1/2 bottom-20 transform -translate-x-1/2 z-30">
          <FloatingCard />
        </div>
      </div>

      {/* ===== DESKTOP LAYOUT ===== */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 h-full hidden md:flex items-center">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-6">
            <div className="md:col-span-7 md:ml-[-70px] lg:col-span-6">
              <h1 className="text-white font-extrabold leading-tight text-4xl whitespace-nowrap mb-4 sm:text-5xl md:text-6xl max-w-xl drop-shadow-md">
                <span className="block">Custom car audio,</span>
                <span className="block">security and fabrication</span>
                <span className="block text-red-600 mt-2">built with precision</span>
              </h1>

              <div className="mt-8">
                <Link
                  href="/#cta"
                  className="inline-block rounded-full bg-red-600 text-white px-6 py-3 font-medium shadow hover:bg-red-800 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 mr-16 lg:col-span-6 flex justify-end items-start">
              <div className="mb-6 mt-20 md:mb-10 md:mt-20 relative">
                <div className="hidden md:block mb-4 md:mb-6 w-[18rem] md:w-64 lg:w-72">
                  <p className={`${roboto.className} mt-4 whitespace-nowrap text-white/90 max-w-xs leading-snug`}>
                    To be the trusted leader in vehicle integrations, known for <br /> innovation,
                    craftsmanship, and customer care.
                  </p>
                </div>

                <FloatingCard />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 to-transparent z-20 pointer-events-none" />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
};

export default Hero;