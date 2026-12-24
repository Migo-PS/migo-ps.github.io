# MIGO PS4 Host

MIGO is an independent firmware guide and launcher for a community-maintained PS4 host.

## Features
- Manual firmware selector with published upstream compatibility notes.
- Remembers the selected firmware in the current browser.
- Blocks the launch link for versions marked unsupported by the upstream notes.
- Responsive interface designed for desktop, mobile, and console browsers.
- Service worker uses a network-first strategy and falls back to cached dashboard files when offline.

## What MIGO does not do
MIGO does not contain or execute exploits, GoldHEN binaries, firmware patches, or Sony proprietary files. The launch link opens the upstream community host in a new tab. MIGO's offline cache covers only its own dashboard shell; the external host must manage its own exploit and payload cache.

Compatibility notes are based on the upstream project's published README and have not been independently tested by MIGO. A listed version is not a guarantee of a successful run.

## Upstream
- Community host: https://patnawa.github.io/GoldhenPS4/g2all/
- Source and compatibility notes: https://github.com/patnawa/GoldhenPS4

Review current upstream instructions, source, integrity information, and licensing before use. Do not update console firmware just to use a host. MIGO is not affiliated with or endorsed by Sony.

## Deploy
GitHub Pages deploys from the repository's GitHub Actions workflow on pushes to the main branch.

Public site: https://migo-ps.github.io/
