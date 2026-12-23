'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'; 

const SAMPLE_REVIEWS = [
  {
    id: 'r1',
    name: 'John Dou',
    issue: 'Car audio fixes',
    rating: 5,
    text:
      'Outstanding audio upgrade that completely transformed my ride. Precision delivered on every promise with expert craftsmanship, seamless installation, and fair pricing.',
  },
  {
    id: 'r2',
    name: 'Rita Dou',
    issue: 'Car repairs',
    rating: 5,
    text:
      'From start to finish, the team was professional and detail-oriented. They customized my security system perfectly and explained everything clearly. Highly recommended.',
  },
  {
    id: 'r3',
    name: 'Vivian Dou',
    issue: 'Car Fabrication',
    rating: 5,
    text:
      "I couldn't be happier with the fabrication work on my car. The design is flawless, the sound system is powerful, and the entire process was smooth and transparent.",
  },
  {
    id: 'r4',
    name: 'Alex Kim',
    issue: 'Performance Tuning',
    rating: 5,
    text:
      'Top-notch service and results. The team tuned my system and the difference is night and day — clear highs, rich mids, and thumping bass without distortion.',
  },
  {
    id: 'r5',
    name: 'Morgan Lee',
    issue: 'Detailing & Security',
    rating: 5,
    text:
      'Excellent attention to detail and fast turnaround. The security integration gives me peace of mind while the audio brings pure joy every drive.',
  },
];

// star row
function StarRow({ rating }) {
  const r = Math.round(rating || 0);
  return (
    <div className="flex items-center gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`w-4 h-4 ${i < r ? 'text-yellow-400' : 'text-slate-200'}`}
          fill={i < r ? 'currentColor' : 'none'}
          stroke="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.387 2.46a1 1 0 00-.364 1.118l1.287 3.975c.3.921-.755 1.688-1.54 1.118L10 14.347l-3.387 2.46c-.784.57-1.839-.197-1.54-1.118l1.287-3.975a1 1 0 00-.364-1.118L2.61 9.402c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.975z" />
        </svg>
      ))}
    </div>
  );
}

// initials
function Avatar({ name }) {
  const initials = name
    ? name
        .split(' ')
        .map((s) => s[0])
        .slice(0, 2)
        .join('')
    : 'U';
  return (
    <div className="w-10 h-10 rounded-full bg-white shadow-inner flex items-center justify-center text-sm font-semibold text-slate-800">
      {initials}
    </div>
  );
}

export default function Reviews({ reviews = SAMPLE_REVIEWS }) {
  return (
    <section data-bg="light" className="bg-[#FCE9E6] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative mb-6 flex items-start justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Reviews</h2>
          </div>

          {/* paragraph top-right */}
          <div className="hidden md:block md:mr-[-50px]  text-slate-700 text-xs">
            <p className="text-sm text-slate-600">
              Our clients trust our reliability, attention to detail, and dedication to delivering
              projects on time and <br /> within budget. Hear from those who have experienced the quality
              and professionalism that sets us <br /> apart in the industry.
            </p>
          </div>
        </div>

        {/* carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 flex">
            {reviews.map((r) => (
              <CarouselItem
                key={r.id}
                className="pl-4 basis-auto"
                style={{ width: '400px', height: '230px' }}
              >
                <div className="bg-white rounded-xl p-6 shadow-md h-full w-full flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={r.name}/>
                      <div>
                        <div className="text-sm font-semibold mt=3 mb-1 text-slate-900">{r.name}</div>
                        <div className="text-xs text-slate-500 mb-6">{r.issue}</div>
                      </div>
                    </div>
                    <StarRow rating={r.rating} />
                  </div>

                  <p
                    className="text-sm text-slate-700 mb-2 overflow-hidden"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {r.text}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-6 text-xs text-slate-500">
          Reviews shown are sample content. We will replace with real reviews when ready.
        </div>
      </div>
    </section>
  );
}
