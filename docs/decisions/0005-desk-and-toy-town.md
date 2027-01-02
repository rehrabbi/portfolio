# 0005 · One desk, one toy town

- **Status** Accepted
- **Date** 2027-01-02

## Context

He, the cat and the sparrow stood on plain colour gradients. They looked finished and the space around them did not. The owner wanted one world for the whole page that still fits one whole day (0003), and picked a tiny desk joined with a storybook town.

## Decision

- The characters are toy sized. Every section is a spot on the same desk or inside the wooden town that stands on it, from dawn to night. Home and contact are the same view at two times of day.
- The places are still pictures with no people or animals in them, made with an image model and kept calm in the upper part, where the words are.
- They sit in one fixed layer behind the page and fade by scroll position, because some sections are many screens tall. Home and the about card keep their own picture, since the camera flies through them.
- Text that would lie on wood, keys or houses gets a paper background instead of a darker picture.
- The painted night sky stays at the start of the about section. It is what is inside his glasses.

## Consequences

- A new section needs a picture, a line in `site/world.css` and its id in `site/world.js`.
- Screens get a 1920 pixel wide picture and phones a tall one. Each visitor loads one set, about 430 KB for screens and 160 KB for phones, and only the first one before the page is ready.
- With reduced motion the places only fade. They do not zoom or move with the pointer.
