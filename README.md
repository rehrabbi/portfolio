# rabbyte · Portfolio

![Status](https://img.shields.io/badge/status-preview-f2f2f0?labelColor=0a0a0a)
![Visibility](https://img.shields.io/badge/visibility-private-0a0b0d)
![Hosting](https://img.shields.io/badge/hosting-Vercel-000000?logo=vercel&logoColor=white)
![Motion](https://img.shields.io/badge/motion-GSAP%20%2B%20Lenis-0a0a0a)
![Commits](https://img.shields.io/badge/commits-conventional-fe5196?logo=conventionalcommits&logoColor=white)
![License](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)

Personal portfolio website of Jireh Rabbi R. Bernardo (rabbyte), Computer Science student at the Polytechnic University of the Philippines and developer working across security, full stack web, data systems and machine learning.

The site is a scroll told story. Each project is a loop of a real problem, the wall that stopped progress, the moment of stepping away, and the breakthrough. The look borrows from a code editor, and the owner appears as a 3D character who compiles from code characters, follows the cursor, gets an idea, walks along the timeline and waves goodbye at the end.

> **Status** Preview. The chosen design, pure black and white with the block cursor logo, is live on Vercel as a static site while real copy and screenshots replace the sample content. It is hidden from search engines until launch. See [docs/design](docs/design) for the direction and [CHANGELOG.md](CHANGELOG.md) for progress.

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
| Direction | Dark editor, recorded in [ADR 0002](docs/decisions/0002-dark-editor-direction.md) |
| Type | Instrument Serif and JetBrains Mono |
| Colour | Pure black and white, `#0a0a0a` and `#f2f2f0` |
| Logo | A terminal block cursor with a lowercase r cut out of it |
| Prototypes | [design/prototypes](design/prototypes), every iteration from first sketch to the chosen build |

## Technology

The live site is a static page in [`site/`](site), plain HTML and CSS with GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13 loaded from public CDNs. Vercel serves it with no build step, configured in [`vercel.json`](vercel.json). A framework may replace it later and would be recorded as an architecture decision.

## Repository layout

```
.
├── .github/              Issue and pull request templates
├── design/
│   └── prototypes/       Throwaway scroll prototypes, v1 to v5
├── docs/
│   ├── decisions/        Architecture decision records
│   └── design/           Story, look, motion and art direction notes
├── site/                 The live static site served by Vercel
├── vercel.json           Vercel output folder and headers
├── CHANGELOG.md          Notable changes per release
├── CONTRIBUTING.md       Branching, commit and review workflow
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

Then visit `http://localhost:8080`. The prototypes are served the same way from `design/prototypes`.

## License

Copyright © 2026 Jireh Rabbi R. Bernardo. All rights reserved. The source code, writing, photographs and artwork in this repository may not be copied, reused or redistributed without written permission.
