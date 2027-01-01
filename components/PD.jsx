'use client';

import React from 'react';
import Image from 'next/image';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const features = [
  {
    title: "Tailored solutions for your ride",
    image: "/nio.png",
    size: "col-span-12 md:col-span-2 md:mt-12", 
  },
  {
    title: "Competitive pricing and honest service",
    image: "/br.png",
    size: "col-span-12 md:col-span-3",
  },
  {
    title: "Trusted local installer",
    image: "/diff.png",
    size: "col-span-12 md:col-span-3",
  },
  {
    title: "Your Ride, Our Priority",
    image: "/PD.jpg",
    size: "col-span-12 md:col-span-4 row-span-2",
  },
  {
    title: "Craftsmanship you can trust",
    description: "Every installation is handled with precision and care, ensuring your car looks, sounds, and performs at its best",
    image: "/audio-3.png",
    size: "col-span-12 md:col-span-8",
  },
];

export default function PrecisionDifference() {
  return (
    <section className="bg-[#FBFBFA] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            The Precision Difference
          </h2>
          <p className="text-slate-500 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            Quality craftsmanship you can count on, with tailored solutions for your ride, 
            competitive pricing and honest service, from your trusted local installer.
          </p>
        </div>

        
        <div className="grid grid-cols-12 gap-4 md:gap-2 auto-rows-[200px] md:auto-rows-[240px]">
          {features.map((item, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-[1rem] group ${item.size}`}
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />

              {/* Text Content */}
              <div className="absolute inset-0 p-4 flex flex-col justify-start">
                <h3 className={`${roboto.className} text-white text-md md:text-xl leading-snug max-w-[280px]`}>
                  {item.title}
                </h3>
                {item.description && (
                  <p className={`${roboto.className} text-white/90 text-xs md:text-sm mt-3 max-w-lg leading-relaxed`}>
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}