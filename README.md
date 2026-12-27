# DevStudioCreations

[DevStudioCreations](https://www.devstudiocreations.in/) is a creative studio based in Dindigul, Tamil Nadu. This repository contains the React and TypeScript source for the studio website.

## Explore the studio

- Watch [brand videos and promotional edits](https://www.devstudiocreations.in/video-editing).
- Browse [graphic design work](https://www.devstudiocreations.in/graphic-design) and [logo design services](https://www.devstudiocreations.in/logo-design).
- Explore [website development](https://www.devstudiocreations.in/website-development) or use the [website redesign checklist](https://www.devstudiocreations.in/website-redesign#redesign-checklist).

## Planning a project

- Copy the [campaign brief with a worked example](campaign-brief.md) before commissioning a [landing page](https://www.devstudiocreations.in/landing-page-development).
- Compare [photography and artist portfolio layouts](https://www.devstudiocreations.in/portfolio-website-development) to decide how visitors should browse your work.

## Local development

Use a recent Node.js LTS release and npm. From the project root, run `npm install` and then `npm run dev`. The development server defaults to port 3000.

## Before deploying

Run `npm run lint` for TypeScript checks and `npm run build` to generate production files in `dist/`. The Vite plugin in `staticPages.ts` generates service pages and the XML sitemap from the same service data used by React. When changing a service URL, check its canonical link, navigation links and sitemap entry together.
