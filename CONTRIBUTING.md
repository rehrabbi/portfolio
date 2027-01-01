# Contributing

This is a personal project, so "contributing" mostly describes how work moves through the repository. Following it keeps the history readable and every deploy traceable.

## Branch model

```
main      ●───────────────●───────────────●      production (Vercel)
           \             / \             /
develop     ●──●──●──●──●   ●──●──●──●──●        stable preview
              \   /  \   /
feature/*      ●─●    ●─●                        preview per pull request
```

- **`main`** holds released code only. Nothing is committed to it directly. It moves forward when `develop` is merged in for a release.
- **`develop`** is where finished work comes together. It should always build and run.
- **Work branches** are cut from `develop` and merged back through a pull request.

### Naming work branches

| Prefix | Use for | Example |
|---|---|---|
| `feature/` | New sections, components, animations | `feature/hero-parallax` |
| `fix/` | Something that behaves incorrectly | `fix/mobile-nav-overlap` |
| `design/` | Mockups and design notes | `design/logo-marks` |
| `docs/` | Documentation only | `docs/case-study-sentinelops` |
| `chore/` | Tooling, dependencies, configuration | `chore/setup-lint` |
| `assets/` | Generated or edited artwork and media | `assets/hero-sequence-v2` |

Use lowercase words separated by hyphens. One concern per branch.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

```
<type>(<optional scope>): <short summary in the imperative>

<optional body explaining why the change was made>
```

Types in use are `feat`, `fix`, `design`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, and `assets`.

Examples

```
feat(hero): add scroll linked depth layers
perf(images): serve hero artwork as AVIF with WebP fallback
docs: record the motion system decision
```

## Pull requests

1. Branch from an up to date `develop`.
2. Push the branch and open a pull request into `develop`. Vercel posts a preview link on the pull request.
3. Fill in the template, including how the change was checked on desktop, mobile, and with reduced motion.
4. Merge with **squash and merge** so each pull request lands as one commit on `develop`.
5. Delete the work branch after merging.

## Releases

1. Open a pull request from `develop` into `main` titled `release: vX.Y.Z`.
2. Move the entries under **Unreleased** in [CHANGELOG.md](CHANGELOG.md) to the new version.
3. Merge with a **merge commit** to keep the release boundary visible.
4. Tag the merge commit `vX.Y.Z` and publish a GitHub release with the same notes.

Versions follow [Semantic Versioning](https://semver.org/). Before the first public launch the site stays on `0.x`.

## Quality bar

A change is ready when

- `node scripts/check-site.mjs` passes, and so do the checks on the pull request
- it works at 375 px, 768 px, and desktop widths
- it respects `prefers-reduced-motion`
- it keeps keyboard navigation and focus visible
- images are compressed and sized for their slot
- no secret, `.env` file, or build output is in the diff

## Decisions

Choices that shape the project, such as the framework, animation libraries, or the branching model, are written down as short records in [docs/decisions](docs/decisions). Add a new numbered file rather than editing an accepted one.
