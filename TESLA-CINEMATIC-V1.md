# TeslaEtherCinematic — V1

Native scientific diagrams from the Tesla DG website; no captured MP4 assets are necessary.

## Preview and render

```bash
npm ci
npm run dev
```

Select **TeslaEtherCinematic** in Studio. The original `RecycledOpsVideo` and `TeslaEtherVideo` compositions are unchanged. Use frame 3450 (01:55) to review the coherent-vortex chapter. Render just that chapter before rendering the whole film:

```bash
npx remotion render src/index.ts TeslaEtherCinematic out/TeslaCinematic-Chapter02.mp4 --frames=3450-4859
npx remotion render src/index.ts TeslaEtherCinematic out/TeslaEtherCinematic.mp4
```

## Source and timing

- Source: `bkoprivica/tesla-gravity-theory-film`, commit `5e96228e75e349be3fc08170649955ad70e30b3d`, `src/components/tesla/Diagram.tsx`, `palette.ts` and `src/styles.css` palette tokens.
- All 16 original draw routines are retained. The website-specific animation/resize/visibility wrapper is replaced with a frame-synchronous Canvas component. Animation time is measured in milliseconds from the beginning of each chapter.
- 1920 × 1080, 30 fps, 14,250 frames (475 seconds). The existing ElevenLabs audio `public/tesla-narration.mp3` is used unchanged.
- Ten chapters, 40 shots. Every original chapter boundary is preserved. V1 cuts within chapters are provisional, not aligned to individual spoken words.
- Three layouts (hero, split, equation) use original palette tokens and deterministic ambient motion. Local serif/sans-serif fallback fonts are intentional; no network font dependency.
- The original scientific drawings are conceptual illustrations, not empirical simulations or measurements.

## Local acceptance

1. Scrub forward and backward through Studio; confirm canvas frames update without relying on real-time playback.
2. Inspect Chapter 02, Chapter 04 (tubes), and Chapter 06 (interference) at several frames. Confirm no clipping or collisions between labels and overlays.
3. Play the entire timeline and check narration matches shot contents; refine `src/tesla-cinematic/timeline.ts` within unchanged chapter durations.
4. Check the original compositions still work. Run `npx tsc --noEmit` and the partial render above; existing lint issues in baseline code are not part of this visual change.
5. Render the whole composition only after the visual review.
