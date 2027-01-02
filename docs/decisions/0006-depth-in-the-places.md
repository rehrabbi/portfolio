# 0006 · Depth in the places

- **Status** Accepted
- **Date** 2027-01-02

## Context

The places (0005) moved with the pointer as one flat picture, by a few pixels. The owner wanted to feel a foreground, a middle and a background.

## Decision

- Every place has a second small picture that says how near each thing is, white for near and black for far (`site/world/<name>-d.webp`, `-s-d` for phones). They were made once from the finished pictures with Depth Anything V2 Small, which runs on the owner's computer. The model is not part of the site.
- `site/world.js` draws the places on a canvas with WebGL and moves every point by its own depth. Near things go with the pointer and the sky goes against it, the same way he and the headings already lean.
- The view is level while the camera flies into his glasses, or the lens would miss.
- It draws only when something changed, and only the one or two places on screen.

## Consequences

- A new place needs its depth picture too. Without it, or without WebGL, the still picture from `site/world.css` is shown.
- The depth pictures add about 47 KB for screens and 20 KB for phones.
- With reduced motion there is no canvas and nothing moves.
