# 0001 · Branching and deployment model

- **Status** Accepted
- **Date** 2026-10-23

## Context

The portfolio will be deployed on Vercel. Vercel builds a production deployment from one branch and a preview deployment for every other branch and pull request. The project also needs a history that reads clearly to reviewers, since the repository itself may be shared alongside the site.

Work will happen in many small pieces (sections, animations, artwork passes), and some of those pieces will be experiments that should never reach the live site.

## Decision

Use two long lived branches and short lived work branches.

- `main` is production. Vercel deploys it to the live domain.
- `develop` is integration. It always builds and acts as a stable preview of the next release.
- Work branches (`feature/`, `fix/`, `docs/`, `chore/`, `assets/`) start from `develop` and return to it through a pull request, each with its own Vercel preview link.

Pull requests into `develop` are squash merged. Releases from `develop` into `main` use a merge commit and are tagged with a semantic version.

## Consequences

- The live site only changes on a deliberate release, so an unfinished animation cannot ship by accident.
- Every change can be reviewed in a real browser through its preview link before it is merged.
- History on `develop` reads as one line per feature, and history on `main` reads as one line per release.
- There is slightly more ceremony than committing straight to `main`. For a single author this is accepted in exchange for safe previews and a clean, presentable history.
- Branch protection rules are not available on private repositories under the free GitHub plan, so the rules above are followed by convention until the repository becomes public.
- The repository's automatic branch deletion is turned off, because it removed `develop` after the first release. Work branches are deleted explicitly when their pull request merges.
