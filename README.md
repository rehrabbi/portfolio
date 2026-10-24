# rabbyte · Portfolio

![Status](https://img.shields.io/badge/status-in%20design-ff5a1f)
![Visibility](https://img.shields.io/badge/visibility-private-0a0b0d)
![Hosting](https://img.shields.io/badge/hosting-Vercel-000000?logo=vercel&logoColor=white)
![Motion](https://img.shields.io/badge/motion-GSAP%20%2B%20Lenis-88ce02)
![Commits](https://img.shields.io/badge/commits-conventional-fe5196?logo=conventionalcommits&logoColor=white)
![License](https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey)

Personal portfolio website of Jireh Rabbi R. Bernardo (rabbyte), Computer Science student at the Polytechnic University of the Philippines and developer working across security, full stack web, data systems and machine learning.

The site is a scroll told story. Each project is a loop of a real problem, the wall that stopped progress, the moment of stepping away, and the breakthrough. The look borrows from a code editor, and the owner's portrait is drawn from code characters that compile into place as you scroll.

> **Status** In design. Story, look and motion are being prototyped and reviewed before production code is written. See [docs/design](docs/design) for the current direction and [CHANGELOG.md](CHANGELOG.md) for progress.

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
| Accent | `#ff5a1f` on `#0a0b0d` |
| Prototypes | [design/prototypes](design/prototypes), four iterations from first sketch to current |

## Technology

Hosting is fixed on Vercel. The production framework is still to be chosen and will be recorded as an architecture decision. The prototypes use plain HTML and CSS with GSAP, ScrollTrigger and Lenis.

## Repository layout

```
.
├── .github/              Issue and pull request templates
├── design/
│   └── prototypes/       Throwaway scroll prototypes, v1 to v4
├── docs/
│   ├── decisions/        Architecture decision records
│   └── design/           Story, look, motion and art direction notes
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

The production site does not exist yet. To view the prototypes, serve the folder and open the latest version.

```bash
python3 -m http.server 8080 --directory design/prototypes
```

Then visit `http://localhost:8080/v4-code/`.

## License

Copyright © 2026 Jireh Rabbi R. Bernardo. All rights reserved. The source code, writing, photographs and artwork in this repository may not be copied, reused or redistributed without written permission.
