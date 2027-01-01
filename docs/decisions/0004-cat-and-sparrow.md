# 0004 · A cat and a sparrow that live on the page

- **Status** Accepted
- **Date** 2027-01-02

## Context

The owner wanted a second character that moves through the whole page as a story while the visitor scrolls: a Siamese cat, playing with the sparrow that the page ends on. They should keep moving when nobody scrolls, and get ready for the next section when somebody does.

## Decision

- Both are sprite sheets cut from short 3D clips, drawn on one small canvas each and moved with a transform. There is no 3D engine on the page.
- They stand on what is really there. Each section lists its surfaces, and before every move the script measures where no word, button, picture or face would be covered.
- What they do is random without repeats, so there is no loop to notice. Scrolling interrupts anything except a jump in the air.
- Clicks pass through them. The script only checks whether a click on empty space landed on the cat.
- One button stops them, and the choice is remembered. Reduced motion always shows them still.

## Consequences

- A new section needs a line in `PLACES` in `site/pets.js`. Without one they only use the bottom of the screen.
- On a phone some screens have no free space. Then they leave and come back when there is some.
- The sheets add about 2.8 MB on a desktop and 1.9 MB on a phone. They load one after another after the page is ready.
