import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { trackProjectView } from '../utils/analytics';

export const VivekShowcase: React.FC = () => (
  <article id="vivek-photography" className="scroll-mt-28 overflow-hidden rounded-3xl bg-[#111110] text-[#FAF6ED] sm:grid sm:grid-cols-[42%_1fr]">
    <div className="relative min-h-56 overflow-hidden sm:min-h-80">
      <img
        src="/assets/projects/vivek-veranda.webp"
        alt="Sunlight falling across a wedding courtyard framed by carved pillars"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </div>
    <div className="flex flex-col items-start justify-center gap-4 p-6 sm:p-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E4CAA6]">
        Website development
      </p>
      <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#FAF6ED] sm:text-4xl">
        Vivek Photography
      </h3>
      <p className="text-sm leading-relaxed text-neutral-200">
        We built a wedding portfolio where couples can browse galleries, explore photography services and enquire on WhatsApp from their phone.
      </p>
      <a
        href="https://vivek-photography-rho.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackProjectView('Vivek Photography')}
        aria-label="Visit Vivek Photography website in a new tab"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FAF6ED] px-5 text-sm font-bold text-[#111110] transition-colors hover:bg-[#E4CAA6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Visit website <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <p className="text-xs leading-relaxed text-neutral-400">The galleries use AI-generated sample images.</p>
    </div>
  </article>
);
