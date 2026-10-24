# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-10-24

### Changed

- The block cursor replaces `{rb}` as the logo in the top bar and the About card

### Fixed

- Automatic branch deletion turned off after it removed `develop` on the first release

## [0.1.0] - 2026-10-24

### Added

- Repository foundation with README, contribution workflow, changelog, issue and pull request templates
- Branching and deployment model recorded in ADR 0001
- Design notes covering the loop story, look, motion principles and art direction history
- Scroll prototypes v1 to v4, from the first sketch to the dark editor direction with the APC Inventory loop
- Dark editor visual direction recorded in ADR 0002
- README badges, story and design overview
- `design/` branch prefix in the contribution guide
- Two v5 prototypes for review, build A on the reference reel's structure and build B on the v4 loop story, sharing one component kit and real project screenshots
- Build C combining A and B, with the sparrow quote kept to the finale only
- Pure black and white build C with the {rb} logo, block cursor favicon and an About card built around the mark
- Logo and colour explorations in docs/design/logo
- Static site in `site/` built from the pure black and white build C, with page metadata and a noindex tag while copy is sample text
- Vercel configuration with security headers and asset caching
