# Design

Working notes for the portfolio's story, look and motion. This file records what was decided and why it looks and moves the way it does.

## The story

The site is told as a series of loops. Each loop follows how the work actually happened.

1. **The problem.** A real project and what it needed to solve.
2. **The wall.** The real failed attempts, shown honestly.
3. **Stepping away.** A short interlude from life outside the screen, which is where the answer usually arrives.
4. **The breakthrough.** The idea that worked, opening into the finished result.

Repetition is the point. Visitors watch the same person hit a wall, step back and rise again, so determination is shown rather than claimed.

| Loop | Project | Wall | Stepping away | Breakthrough |
|---|---|---|---|---|
| 01 | SentinelOps | Two reverted approaches to access control | Gym | Access checked per record, denied by default |
| 02 | APC Inventory | Race condition, merged lots, UTC dates | Guitar, two notes at once is a chord and two writes at once is a bug | The database keeps the books with locks, FEFO and integrity tests |
| 03 | CIB detection | No labeled data, every account looks normal alone | Chess, see the board and not the square | Look at the crowd, network view with SHAP explanations |
| Epilogue | Always learning | | Books | |

The site ends on the owner's own line, "a sparrow rests because the sky has always been faithful", drawn as a sparrow made from the words themselves.

## Look

- **Theme** calm and formal, with the chrome of a code editor (a file name per section, a line number gutter, a floating bar).
- **Type** Instrument Serif for headlines and statements, JetBrains Mono for interface and code.
- **Colour** one whole day. Home is dawn, About early morning, Experience and Work the clear part of the day, Stack and Services the afternoon, Books the golden hour, the sparrow dusk, and Contact night. The colours are pastel and never loud, and text is a deep plum instead of black. They all live in `site/sky.css`. The older black and white, and orange before it, are retired.
- **Logo** a terminal block cursor with a lowercase r cut out of it, sitting on a grey underline: the cursor is still writing, the r is Rabbi, the line is built one byte at a time. It is both the mark and the favicon. `{rb}` was the first choice and is kept in the explorations. Bird marks were rejected. Explorations are in [logo/](logo).
- **Portrait** the character's front pose, redrawn from code characters that compile into place when the page opens.
- **Character** a 3D cartoon of the owner in the hero, about, experience, work, stack, books and contact sections. Eight short clips (head turn, wink, wave, idea, typing, walk, toss, page) are cut out and exported as greyscale stills in `site/guy`, and `site/guy.js` picks the still to show. All clips share one 1280 x 720 frame, so the body stays in place when he moves from one to another. Looking up and down has no clip: the script slides his features inside his head. The laptop is one still drawn over every pose. His legs are one still too, drawn under the head turn so he can stand. In experience his steps follow how fast the ground moves, and walking left is the same walk mirrored. In stack only the arm is a clip: the cube he throws is built on the page from the same icons as the tiles. In books the scroll sets how many pages should be turned and he turns them one at a time, so page and hand always run on the same clock.
- **Cat and sparrow** a Siamese cat and a sparrow, from twelve short clips cut into sprite sheets in `site/pets` (a smaller set in `site/pets/s` for phones). `site/pets.js` runs them. Each section lists the things they can stand on, and the script measures which stretches are free of words, buttons, pictures and his face before one of them goes there. They are company, not guides: nothing on the page depends on them. The sparrow also carries the last scene, where it lands and turns into the words. Recorded in [ADR 0004](../decisions/0004-cat-and-sparrow.md).
- **Into the glasses** the hero is pinned while the camera flies at one lens. The about section's own elements are moved into a layer clipped to the lens for the trip and handed back when the lens is larger than the screen, so nothing is drawn twice and there is no cut.

## Motion principles

- Every section uses a different technique, so nothing repeats. The technique in use is named in the status bar.
- Scroll drives the story. Pinned scenes play in step with the scroll and reverse when scrolling back.
- Small details move too. Buttons pull toward the cursor, links draw their underline, tags decode like a terminal, rows and pieces lift on hover.
- Everything must still read with reduced motion turned on.

Four styles were sampled on the same scene before the dark editor direction was chosen: cinematic, collage, surreal render and duotone. The reasons are in [ADR 0002](../decisions/0002-dark-editor-direction.md). The move to colour is in [ADR 0003](../decisions/0003-one-whole-day.md).
