import { borderGlow } from './BorderGlow';
import React, { useState } from 'react';

const designs = Array.from({ length: 22 }, (_, index) => {
  const number = index + 1;
  return {
    number,
    src: `/assets/graphic-work/page-${String(number).padStart(2, '0')}.jpg`,
  };
});

export const GraphicWork: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleDesigns = showAll ? designs : designs.slice(0, 6);

  return (
    <section id="graphic-work" className="mt-14 md:mt-16 pb-12" aria-labelledby="graphic-work-heading">
      <p className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase font-mono mb-2">
        OUR GRAPHIC DESIGN WORK
      </p>
      <h2 id="graphic-work-heading" className="text-2xl sm:text-3xl font-extrabold text-[#111113] tracking-tight">
        Designs That Speak
      </h2>
      <p className="mt-3 text-sm sm:text-base text-neutral-600">
        Explore our collection of branding, promotional and social media designs. Select a design to view it larger.
      </p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleDesigns.map((design) => (
          <a
            key={design.number} {...borderGlow}
            href={design.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open graphic design ${design.number} in a new tab`}
            className="group rounded-2xl p-3 bg-white border border-[#E7E1D8] shadow-sm hover:shadow-lg transition-shadow"
          >
            <img
              src={design.src}
              alt={`Graphic design portfolio page ${design.number}`}
              loading="lazy"
              decoding="async"
              className="w-full aspect-square rounded-xl object-contain bg-[#F8F5EF]"
            />
            <p className="px-1 pt-3 pb-1 text-sm font-bold text-neutral-800 group-hover:text-orange-600">
              Design {String(design.number).padStart(2, '0')}
            </p>
          </a>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
        className="mt-6 px-6 py-3 rounded-full bg-[#111113] text-white text-sm font-bold hover:bg-neutral-700 transition-colors"
      >
        {showAll ? 'Show Less' : 'View All 22 Designs'}
      </button>
    </section>
  );
};
