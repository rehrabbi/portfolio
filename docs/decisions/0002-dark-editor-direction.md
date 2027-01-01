# 0002 · Dark editor visual direction

- **Status** Partly replaced by [0003](0003-one-whole-day.md). The editor stays, the dark colours do not
- **Date** 2026-10-24

## Context

The portfolio needs a look that feels original, formal and clearly the owner's own, while carrying a lot of motion. Four art directions were sampled (cinematic photography, mixed media collage, surreal 3D render, duotone print) and two full prototypes were built, one minimal and one collage.

The collage prototype was closer, but the owner asked for something formal and dark with a programming feel in the design and the motion.

## Decision

Use a dark editor direction.

- The page chrome borrows from a code editor, with file tabs that change per section, a line number gutter and a status bar.
- Instrument Serif carries the voice, JetBrains Mono carries the interface.
- One accent colour, `#ff5a1f`, on near black.
- The owner's portrait is rendered from code characters instead of a photograph or illustration.
- Project scenes use real developer artifacts such as pull request diffs, terminals, build logs and test output.

## Consequences

- The visual language and the subject (software work) reinforce each other, so the site reads as authored rather than templated.
- Personal scenes (gym, guitar, chess, books) need translating into the same language, which is now part of each scene's design.
- The code portrait needs the owner's own photos as source material.
- Heavier canvas rendering in the hero and ending must be kept within performance budgets and paused when off screen.
