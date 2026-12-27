export interface WebsiteProject {
  id: string;
  title: string;
  category: 'Website Development';
  tag: string;
  summary: string;
  image: string;
  deliverables: string[];
  techStack: string[];
  liveUrl: string;
  label: string;
  caption: string;
  webp: string;
}

export const websiteProjects: WebsiteProject[] = [
  {
    id: 'vivek-photography',
    title: 'Vivek Photography',
    category: 'Website Development',
    tag: 'Wedding Photography & Films',
    label: 'Wedding Portfolio',
    caption: 'Every love has a story.',
    summary: 'Couples can browse wedding galleries, explore photography services and enquire on WhatsApp. The galleries use AI-generated sample images.',
    image: '/assets/projects/vivek-veranda.webp',
    webp: '/assets/projects/vivek-veranda.webp',
    deliverables: [
      'Responsive wedding galleries with category filters',
      'Full-screen photo viewer and individual wedding stories',
      'Colour transitions between pages and a camera focus cursor',
      'Direct phone, email, Instagram and WhatsApp links',
    ],
    techStack: ['React', 'Tailwind CSS', 'GSAP', 'Vercel'],
    liveUrl: 'https://vivek-photography-rho.vercel.app/',
  },
  {
    id: 'my-sketchbook',
    label: 'Artist Portfolio',
    caption: 'A creative journey through stories, sketches, and imagination.',
    webp: '/assets/projects/sketchbook-hero.webp',
    title: 'My Sketchbook',
    category: 'Website Development',
    tag: 'Artist Portfolio & Blog',
    summary: 'A creative journey through stories, sketches, and imagination. Built with responsive notebook paper textures, floating animated doodles, a featured artwork gallery, and storytelling blog notes.',
    image: '/assets/projects/sketchbook-hero.png',
    deliverables: [
      'Hand-drawn doodle aesthetic & notebook textured UI',
      'Interactive featured sketch gallery & artwork showcase',
      'Integrated artist blog stories with sticky-note typography',
      'High-performance responsive design deployed live on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web', 'Vercel'],
    liveUrl: 'https://mysketchbook-amber.vercel.app/',
  },
];
