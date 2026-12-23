// components/Projects.jsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  { id: 1, title: 'Style Meets Performance', image: '/projects/1.png', alt: 'Blue truck' },
  { id: 2, title: 'Sound That Moves You', image: '/projects/2.png', alt: 'Audio setup' },
  { id: 3, title: 'Style Meets Performance', image: '/thumb1.png', alt: 'Red sports car' },
  { id: 4, title: 'Protect What Drives You', image: '/audio-3.png', alt: 'Car dash' },
  { id: 5, title: 'One-of-a-Kind Builds', image: '/projects/5.png', alt: 'Muscle car' },
  { id: 6, title: 'Crafted for Your Lifestyle', image: '/projects/6.jpg', alt: 'Motorbike' },
];

export default function Projects() {
  return (
    <section id="projects" data-bg="dark" className="bg-[#FBF6F1] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Custom Creations
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            See how we've transformed rides with custom audio, security, and precision craftsmanship.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="group block rounded-2xl overflow-hidden relative focus:outline-none focus:ring-4 focus:ring-[#B69D71]/30"
              aria-label={p.title}
            >
              {/* Image */}
              <div className="w-full h-64 md:h-72 lg:h-80 relative">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                  className="transform transition-transform duration-500 group-hover:scale-105"
                  priority={false}
                />
              </div>

              {/* dark overlay for tone and readability */}
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/30 transition-colors duration-300 pointer-events-none" />

              {/* title top-left */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-white text-sm font-medium drop-shadow">{p.title}</span>
              </div>

              <div className="absolute left-0 right-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
