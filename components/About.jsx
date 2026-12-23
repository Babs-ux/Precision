import React, { useState } from "react";
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const cards = [
  {
    id: 1,
    type: "image",
    image: "/Contact.png", // change to your real path
    subtitle:
      "Founded by Juan Sanchez, Precision grew from a love for cars and sound into a trusted name in custom vehicle solutions",
  },
  {
    id: 2,
    type: "dark",
    title: "Our Vision",
    subtitle:
      "To be the trusted leader in vehicle solutions, known for innovation, craftsmanship, and customer care.",
  },
  {
    id: 3,
    type: "light",
    title: "Our Mission",
    subtitle: "Experience unbeatable car audio, precision fabrication—crafted with passion, style, and unmatched innovation.",
  },
];

export default function AboutUs() {
  const [active, setActive] = useState(null);

  return (
    <section id="about" data-bg="light" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-3">
        The Precision Difference
      </h2>
      <p className="text-center text-sm text-gray-600 max-w-2xl mx-auto mb-8">
        At Precision Mobile Integrations, we create custom car audio, security, and
        fabrication solutions that bring your ride the perfect balance of sound,
        safety, and style.
      </p>

      <div  className="flex flex-col md:flex-row gap-3 items-stretch" style={{ minHeight: 220 }}>
        {cards.map((card, i) => {
          const isActive = active === i;
          const flexValue = active === null ? 1 : isActive ? 1.85 : 1; // adjust the spread

          return (
            <button
              key={card.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onBlur={() => setActive(null)}
              className="relative rounded-2xl overflow-hidden focus:outline-none min-w-0"
              style={{
                flex: flexValue,
                transition: "flex 380ms cubic-bezier(.2,.8,.2,1)",
                display: "flex",
                alignItems: "stretch",
                minHeight: 220,
              }}
              aria-label={card.title || card.subtitle}
            >
              {/* Image card */}
              {card.type === "image" && (
                <div
                  className="w-full h-[360px] rounded-2xl bg-[#110B0D66] bg-cover bg-center flex items-end"
                  style={{
                    backgroundImage: `url(${card.image})`,
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <div className={` ${roboto.className} text-white p-5 text-[14px] mb-2 text-justify line-clamp-2 md:text-base`}>
                    {card.subtitle}
                  </div>
                </div>
              )}

              {/* Dark card (Vision) */}
                {card.type === "dark" && (
                <div
                    className="w-full/9 h-[360px] bg-[#151515] text-white p-6 md:p-8 relative rounded-2xl overflow-hidden flex flex-col justify-end"
                    aria-label={card.title}
                >
                    {/* Top-left icon */}
                    <span className="absolute top-4 left-4 p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                    <path fill="currentColor" d="M160 80a8 8 0 0 1 8-8h72a8 8 0 0 1 0 16h-72a8 8 0 0 1-8-8m80 88h-72a8 8 0 0 0 0 16h72a8 8 0 0 0 0-16m0-64h-72a8 8 0 0 0 0 16h72a8 8 0 0 0 0-16m0 32h-72a8 8 0 0 0 0 16h72a8 8 0 0 0 0-16m-96-72v128a16 16 0 0 1-16 16H88a80 80 0 0 1-80-80.61C8.33 83.62 44.62 48 88.9 48H128a16 16 0 0 1 16 16m-16 0H88.9C53.38 64 24.26 92.49 24 127.51A64 64 0 0 0 88 192h40Z"/></svg>
                    </span>

                    {/* Text aligned to bottom */}
                    <div className="mb-2 text-2xl absolute bottom-20 left-4 font-medium">{card.title}</div>
                    <div className="text-sm ml-[-2px] md:ml-[-10px] text-slate-300 md:line-clamp-2 line-clamp-3 text-justify" >{card.subtitle}</div>
                </div>
                )}

                {/* Light card (Mission) */}
                {card.type === "light" && (
                <div
                    className="w-full h-[360px] bg-gray-200 text-gray-800 p-6 md:p-8 relative rounded-2xl overflow-hidden flex flex-col justify-start"
                    aria-label={card.title}
                >
                    {/* Text */}
                    <div>
                    <div className="text-lg font-semibold absolute top-6 left-4 ">{card.title}</div>
                    <div className="text-md mt-8 ml-[-10px] justify-center md:line-clamp-2 line-clamp-4 text-justify">{card.subtitle}</div>
                    </div>

                    {/* Bottom-left icon */}
                    <span className="absolute bottom-4 left-4 p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M4.252 20q-1.04 0-1.771-.73q-.731-.728-.731-1.77q0-.898.572-1.586t1.428-.854V8.94q-.856-.165-1.428-.853Q1.75 7.398 1.75 6.5q0-1.042.729-1.77Q3.207 4 4.248 4t1.771.73t.731 1.77q0 .898-.572 1.587q-.572.688-1.428.854V11.5h6.75V8.94q-.856-.165-1.428-.853Q9.5 7.398 9.5 6.5q0-1.042.729-1.77q.728-.73 1.769-.73t1.771.73t.731 1.77q0 .898-.572 1.587q-.572.688-1.428.854V11.5h6.77V8.94q-.856-.165-1.429-.853q-.572-.689-.572-1.587q0-1.042.729-1.77q.728-.73 1.769-.73t1.772.73t.73 1.77q0 .898-.572 1.587q-.572.688-1.428.854V12.5H12.5v2.56q.856.165 1.428.853q.572.689.572 1.587q0 1.042-.728 1.77q-.729.73-1.77.73t-1.771-.73T9.5 17.5q0-.898.572-1.586t1.428-.854V12.5H4.75v2.56q.856.165 1.428.853q.572.689.572 1.587q0 1.042-.728 1.77q-.729.73-1.77.73m-.002-1q.617 0 1.059-.441q.441-.442.441-1.059t-.441-1.059Q4.867 16 4.25 16t-1.059.441q-.441.442-.441 1.059t.441 1.059Q3.633 19 4.25 19m0-11q.617 0 1.059-.441q.441-.442.441-1.059t-.441-1.059Q4.867 5 4.25 5t-1.059.441Q2.75 5.883 2.75 6.5t.441 1.059Q3.633 8 4.25 8M12 19q.617 0 1.059-.441q.441-.442.441-1.059t-.441-1.059T12 16t-1.059.441T10.5 17.5t.441 1.059Q11.383 19 12 19m0-11q.617 0 1.059-.441q.441-.442.441-1.059t-.441-1.059Q12.617 5 12 5t-1.059.441T10.5 6.5t.441 1.059Q11.383 8 12 8m7.77 0q.617 0 1.058-.441q.441-.442.441-1.059t-.441-1.059Q20.387 5 19.769 5t-1.058.441q-.442.442-.442 1.059t.442 1.059Q19.152 8 19.769 8m0-1.5"/></svg>
                    </span>
                </div>
                )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
