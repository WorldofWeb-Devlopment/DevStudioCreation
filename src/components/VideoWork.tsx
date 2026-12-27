import { borderGlow } from './BorderGlow';
import React from 'react';

const videos = [
  { title: 'Brand Video 2', src: '/assets/videos/brand-video-2.mp4' },
  { title: 'Brand Video 3', src: '/assets/videos/brand-video-3.mp4' },
  { title: 'Promotion Video 1', src: '/assets/videos/promotion-video-1.mp4' },
];

export const VideoWork: React.FC = () => (
  <section id="video-work" className="mt-14 md:mt-16" aria-labelledby="video-work-heading">
    <p className="text-xs font-bold tracking-[0.22em] text-orange-600 uppercase font-mono mb-2">
      OUR VIDEO WORK
    </p>
    <h2 id="video-work-heading" className="text-2xl sm:text-3xl font-extrabold text-[#111113] tracking-tight">
      Stories in Motion
    </h2>
    <p className="mt-3 text-sm sm:text-base text-neutral-600">
      Explore a selection of our brand and promotional video edits.
    </p>
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {videos.map((video) => (
        <article key={video.src} {...borderGlow} className="bg-white rounded-2xl p-4 border border-[#E7E1D8] shadow-sm">
          <video
            className="w-full aspect-[9/16] rounded-xl bg-neutral-900 object-contain"
            controls
            playsInline
            preload="metadata"
            aria-label={video.title}
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support video playback.
          </video>
          <h3 className="mt-4 text-lg font-extrabold text-[#111113]">{video.title}</h3>
        </article>
      ))}
    </div>
  </section>
);
