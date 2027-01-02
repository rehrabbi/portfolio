# 0007 · A flight between two places

- **Status** Proposed, a trial with one clip
- **Date** 2027-01-02

## Context

The places (0005) faded into each other. The owner wanted the page to feel like one trip through the same little world.

## Decision

- One clip, made from the pictures of both places, is cut into 96 pictures. The scroll turns them over, so it runs forwards and backwards at the reader's own speed.
- The pictures travel in one file for each shape: `site/world/trip-1.bin` for screens and `trip-1-s.bin` for phones. It starts with how many pictures there are and how long each one is, then the WebP pictures follow.
- `Trip` in `site/world.js` keeps about 20 pictures ready around the current one and draws them on the same canvas as the places. The places stop leaning just before the flight and start again after it, so the two meet without a jump.
- An empty strip (`.trip`, 70% of the screen) gives the flight room, so the first words of Experience arrive when it has landed.
- A video file was not used, because jumping to an exact moment in a video is slow and uneven on phones.

## Consequences

- It adds about 1.3 MB on a screen and 0.45 MB on a phone, fetched only when the About card is close.
- If the file is late, or the browser saves data, the old fade is shown.
- With reduced motion there is no strip, no flight and no download.
- If the picture of About or Experience changes, the clip has to be made again.
