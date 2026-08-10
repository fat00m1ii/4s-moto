# 4s.moto — product launch site

Immersive, cinematic single-page launch experience for **4s.moto**.

- **Stack:** Next.js (App Router) + TypeScript, GSAP ScrollTrigger, Lenis smooth scroll
- **Features:** pinned scroll-scrubbed image sequence, animated counters, scroll-triggered fade-up + parallax, cinematic full-bleed sections, video-ready blocks
- **Live:** https://4s-moto.vercel.app

## Develop
```bash
npm install
npm run dev
```

## Notes
Background "video" blocks currently use cinematic Ken Burns image treatments and accept an
optional `video` MP4 prop (drop real loops into `public/assets` and pass `video="/assets/…​.mp4"`).
