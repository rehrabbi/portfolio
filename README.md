# Jireh Rabbi Bernardo · Portfolio

Personal portfolio website of Jireh Rabbi R. Bernardo, Computer Science student at the Polytechnic University of the Philippines and developer working across security, full stack web, and machine learning projects.

The site is built as a motion driven experience. Scroll tells the story, original artwork carries the visual identity, and every animation exists to explain something about the work rather than to decorate it.

> **Status** In design. The visual direction, content, and technology stack are being decided before any product code is written. See [CHANGELOG.md](CHANGELOG.md) for progress.

## Goals

- Present selected projects with enough depth that a reviewer understands the problem, the approach, and the result
- Feel original and authored, with no template layouts or stock visual patterns
- Use motion with intent, including scroll linked parallax, page transitions, and interaction feedback
- Stay fast, accessible, and readable with reduced motion turned on
- Read as professional and formal to recruiters and faculty while still showing personality

## Planned sections

| Section | Purpose |
|---|---|
| Opening | First impression and identity, the signature motion moment |
| About | Background, focus areas, and what drives the work |
| Selected work | Case studies of chosen projects |
| Experience | Internship and work history |
| Skills and tools | Technologies grouped by how they are actually used |
| Contact | Ways to reach out, résumé download |

Sections will be refined during the design phase.

## Technology

To be decided in the design phase and recorded as an architecture decision in [docs/decisions](docs/decisions). Hosting is fixed on Vercel.

## Repository layout

```
.
├── .github/              Issue and pull request templates
├── docs/
│   └── decisions/        Architecture decision records
├── CHANGELOG.md          Notable changes per release
├── CONTRIBUTING.md       Branching, commit, and review workflow
└── README.md
```

The layout grows once the stack is chosen.

## Branches and deployment

| Branch | Role | Vercel environment |
|---|---|---|
| `main` | Released, production ready code only | Production |
| `develop` | Integration branch for finished features | Preview (stable) |
| `feature/*`, `fix/*`, `docs/*`, `chore/*` | One change each, branched from `develop` | Preview per pull request |

Full workflow in [CONTRIBUTING.md](CONTRIBUTING.md). The reasoning is in [ADR 0001](docs/decisions/0001-branching-and-deployment.md).

## Running locally

Instructions will be added once the stack is in place.

## License

Copyright © 2026 Jireh Rabbi R. Bernardo. All rights reserved. The source code, writing, and artwork in this repository may not be copied, reused, or redistributed without written permission.
