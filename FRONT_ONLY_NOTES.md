# Front-End Only Notes

This copy is prepared as a committee-ready offline MVP.

- No backend folder.
- No paid AI API keys.
- No Supabase connection.
- No Voiceflow widget.
- 3 AI models are simulated locally in `public/assets/app.js`.
- Phone data is local in both JSON and JS formats under `public/data/`.
- Phone images are generated locally as SVG/data images, so the demo does not depend on external image URLs.

Run with:

```bash
npm run dev
```

Or open `public/index.html` directly for a basic offline demo.

## Final QA Fix Pack — ClariQ 1.7

- Rebranded the visible MVP from PinQ to ClariQ and added the supplied logo asset locally.
- Added an interactive CSS 3D ClariQ hero logo with depth, orbit rings, mouse tilt, and the slogan: “Is the Clarity for you”.
- Removed blocking external CDN dependencies from the page head so the MVP stays offline-first.
- Reworked phone filtering with normalized/fuzzy search, tag aliases, fallback lookup, stable sorting, and a reset-filters state.
- Fixed category/device lookup reliability for Budget, Balanced, Performance, Gaming, Camera, and iPhone filters.
- Redesigned chat quick prompts as a compact horizontal scroll strip and made follow-up suggestions small inline chips inside the chat history so they do not cover the conversation.
- Added defensive rendering around the phone grid to prevent one bad item from breaking the whole page.
