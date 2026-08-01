# Happy Friendship Day 🎀 — Digital Scrapbook Gift Site

A soft, pastel, scroll-animated friendship-day gift site built with
React + Vite, Tailwind CSS, and Framer Motion. No backend — everything
is powered by local JSON data.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## What's already in here

- The 8 photos in `public/assets/photos/` and the video in
  `public/assets/videos/` are your real uploaded ones — captions are
  already written in `src/data/photos.json` / `src/data/videos.json`.
- "Savera" is set as the first song in the playlist. Claude can't
  download or embed copyrighted music, so `savera.mp3` isn't included —
  drop your own licensed copy into `public/assets/songs/savera.mp3`
  and it'll play immediately (see the README in that folder).

## Personalizing it

- **Friend's name** — edit `FRIEND_NAME` at the top of `src/App.jsx`.
- **The letter** — edit `LETTER_TEXT` in `src/components/Letter.jsx`.
- **Photos** — replace the SVGs in `public/assets/photos/` with real
  photos (keep the filenames or update `src/data/photos.json`).
- **Videos** — drop `.mp4` files into `public/assets/videos/` (see the
  README there) and update `src/data/videos.json` if you rename them.
- **Songs** — drop `.mp3` files into `public/assets/songs/` and update
  `src/data/songs.json`. Add `ambient.mp3` for the background-music
  toggle in the top-right corner.
- **Qualities / Timeline** — edit `src/data/qualities.json` and
  `src/data/timeline.json`.
- **Colors** — tweak the `blush`, `lav`, `plum`, `butter` palette in
  `tailwind.config.js`.

## Sections

1. Hero — big "Open My Gift" moment
2. Notification — tap-to-open lock-screen style card
3. Letter — self-typing handwritten note
4. Lifetime Bestie Award — downloadable certificate (PNG, generated on
   the fly with Canvas — no image libraries needed)
5. Why You're Special — animated quality cards
6. Memories Gallery — 8-photo grid with a fullscreen lightbox
7. Video Memories — poster + play/pause video cards
8. Favorite Songs — playlist with progress bar and skip controls
9. Friendship Timeline — animated vertical timeline
10. Final Thank You — confetti + "Read Again"

## Build for production

```bash
npm run build
npm run preview
```

The optimized site is output to `dist/`.
