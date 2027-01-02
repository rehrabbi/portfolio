# rabbyte · Portfolio

[![Checks](https://github.com/rehrabbi/portfolio/actions/workflows/checks.yml/badge.svg?branch=develop)](https://github.com/rehrabbi/portfolio/actions/workflows/checks.yml)
[![Release](https://img.shields.io/github/v/release/rehrabbi/portfolio)](https://github.com/rehrabbi/portfolio/releases)
[![Live site](https://img.shields.io/badge/live-rabbyte--dev.vercel.app-0a0a0a)](https://rabbyte-dev.vercel.app)

[![The portfolio's opening screen](site/og-image.jpg)](https://rabbyte-dev.vercel.app)

Personal portfolio website of Jireh Rabbi R. Bernardo (rabbyte), Computer Science student at the Polytechnic University of the Philippines and developer working across security, full stack web, data systems and machine learning.

The site is a scroll told story. Each project is a loop of a real problem, the wall that stopped progress, the moment of stepping away, and the breakthrough. The look borrows from a code editor, and the owner appears as a 3D character who compiles from code characters, follows the cursor, gets an idea, walks along the timeline and waves goodbye at the end.

**Contents** [Goals](#goals) · [Story](#story) · [Design](#design) · [Technology](#technology) · [Repository layout](#repository-layout) · [Branches and deployment](#branches-and-deployment) · [Running locally](#running-locally) · [License](#license)

## Goals

- Present selected projects with enough depth that a reviewer understands the problem, the approach and the result
- Feel original and authored, with no template layouts or stock visual patterns
- Use motion with intent, from scroll linked scenes down to button and link hover states
- Stay fast, accessible and readable with reduced motion turned on
- Read as professional and formal to recruiters, clients and faculty while still showing personality

## Story

| Loop | Project | Stepping away |
|---|---|---|
| 01 | SentinelOps, secure incident management | Gym |
| 02 | APC Inventory, transaction based pharma inventory | Guitar |
| 03 | CIB detection, coordinated behaviour on YouTube | Chess |
| Epilogue | Always learning | Books |

Full breakdown in [docs/design/README.md](docs/design/README.md).

## Design

| | |
|---|---|
| Direction | A code editor under one whole day of sky, recorded in [ADR 0003](docs/decisions/0003-one-whole-day.md) |
| Type | Instrument Serif and JetBrains Mono |
| Colour | Calm pastels from dawn to night, one sky per section. Every colour comes from [`site/sky.css`](site/sky.css) |
| Places | One desk, one wooden toy town, one day. A picture per section, moved in depth with the pointer by [`site/world.js`](site/world.js) |
| Company | A Siamese cat and a sparrow that roam the page and follow the scroll, run by [`site/pets.js`](site/pets.js) |
| Logo | A terminal block cursor with a lowercase r cut out of it |

## Technology

The live site is a static page in [`site/`](site), plain HTML and CSS with GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13 loaded from public CDNs. Vercel serves it with no build step, configured in [`vercel.json`](vercel.json). A framework may replace it later and would be recorded as an architecture decision.

## Repository layout

```
.
├── .github/              Issue and pull request templates
├── docs/
│   ├── decisions/        Architecture decision records
│   └── design/           Story, look and motion notes
├── scripts/              The site file check that runs on every pull request
├── site/                 The live static site served by Vercel
├── vercel.json           Vercel output folder and headers
├── CHANGELOG.md          Notable changes per release
├── CONTRIBUTING.md       Branching, commit and review workflow
├── LICENSE
├── SECURITY.md           How to report a problem
└── README.md
```

## Branches and deployment

| Branch | Role | Vercel environment |
|---|---|---|
| `main` | Released, production ready code only | Production |
| `develop` | Integration branch for finished work | Preview (stable) |
| `feature/*`, `fix/*`, `design/*`, `docs/*`, `chore/*`, `assets/*` | One change each, branched from `develop` | Preview per pull request |

Full workflow in [CONTRIBUTING.md](CONTRIBUTING.md). The reasoning is in [ADR 0001](docs/decisions/0001-branching-and-deployment.md).

## Running locally

```bash
python3 -m http.server 8080 --directory site
```

Then visit `http://localhost:8080`. To check that every script parses and every file the site uses exists:

```bash
node scripts/check-site.mjs
```

## License

The repository is public to read and review. Copyright © 2026 Jireh Rabbi R. Bernardo. All rights reserved. The source code, writing, photographs and artwork in this repository may not be copied, reused or redistributed without written permission. See [LICENSE](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md).
