'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  { id: 1, title: 'Precision upgrades, clean wiring, and reliable all-terrain performance overall', image: '/projects/1.png', alt: 'Blue truck' },
  { id: 2, title: 'Expert installation enhancing audio clarity, wiring quality, and daily driving comfort', image: '/projects/2.png', alt: 'Audio setup' },
  { id: 3, title: 'Premium tuning delivering cleaner wiring, and enhanced vehicle performance.', image: '/thumb1.png', alt: 'Red sports car' },
  { id: 4, title: 'Seamless dashboard integration providing clearer navigation, and refined usability.', image: '/audio-3.png', alt: 'Car dash' },
  { id: 5, title: 'High-performance upgrade, interior feel, and overall driving experience.', image: '/projects/5.png', alt: 'Muscle car' },
  { id: 6, title: 'Custom lighting and improving visibility, sound clarity, and riding style.', image: '/projects/6.jpg', alt: 'Motorbike' },
];

export default function Projects() {
  return (
    <section id="projects" data-bg="dark" className="bg-[#FBFBFA] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Custom Creations
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            See how we've transformed rides with custom audio, security, and precision craftsmanship.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            // ... inside your projects.map((p) => ( ...
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="group flex flex-col bg-[#F3F4F6] rounded-[2rem] p-4 transition-all duration-300 hover:shadow-xl"
              aria-label={p.title}
            >
              {/* Image Container with smaller dimensions */}
              <div className="w-full h-80 md:h-85 relative overflow-hidden rounded-[1.5rem]">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                  className="transform transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Text Section stays below */}
              <div className="pt-4 pb-2 px-2">
                <p className="text-[#6B7280] text-xs md:text-sm leading-relaxed">
                  {p.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}