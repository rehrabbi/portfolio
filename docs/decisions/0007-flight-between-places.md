# 0007 · Flights between the places

- **Status** Proposed, first tried with one clip and then made for five
- **Date** 2027-01-02

## Context

The places (0005) faded into each other. The owner wanted the page to feel like one trip through the same little world.

## Decision

- Five of the seven changes of place are flights. Work to Stack and Services to Books still fade, as a rest between them.
- Each flight is a clip made from the pictures of both places and cut into 96 pictures. The scroll turns them over, so it runs forwards and backwards at the reader's own speed.
- The pictures travel in one file for each shape: `site/world/trip-1.bin` to `trip-5.bin` for screens, and the same names with `-s` for phones. It starts with how many pictures there are and how long each one is, then the WebP pictures follow.
- Where a clip let solid things turn see-through, they were cut out of one good picture and moved as solid pieces instead.
- `FLIGHTS` in `site/world.js` lists them, and `Trip` keeps about 20 pictures ready around the current one and draws them on the same canvas as the places. The places stop leaning just before the flight and start again after it, so the two meet without a jump.
- An empty strip (`.trip`, 70% of the screen) gives each flight room, so the first words of the next section arrive when it has landed.
- A video file was not used, because jumping to an exact moment in a video is slow and uneven on phones.

## Consequences

- All five add about 6.6 MB on a screen and 2.2 MB on a phone. Each one is fetched only when its place is close, and its open pictures are let go once it is far away.
- If the file is late, or the browser saves data, the old fade is shown.
- With reduced motion there are no strips, no flights and no downloads.
- If the picture of a place changes, the clips on both sides of it have to be made again.
