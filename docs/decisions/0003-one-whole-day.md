# 0003 · One whole day of colour

- **Status** Accepted
- **Date** 2027-01-01

## Context

The site was black and white. The character, added later, is a soft 3D cartoon, and grey made him look flat. The owner asked for colour that feels calm and pastel, not vibrant and not bright.

## Decision

The page is one whole day. It starts at dawn and ends at night, and each section has its own soft sky that begins where the one above it ends.

- The code editor from [0002](0002-dark-editor-direction.md) stays: file names, line numbers, terminals.
- The character is shown in his own toned down colours on a transparent background.
- Every colour is a variable in `site/sky.css`. A section changes its sky by setting variables, never by restyling its parts.
- The bars turn light on dark over the night section.

## Consequences

- Text must be dark enough on every sky. Small text keeps a contrast of at least 4.5 to 1.
- New pictures of the character need a clean cut-out, because nothing hides their edges any more.
