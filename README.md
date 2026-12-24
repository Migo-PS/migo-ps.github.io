# Migo PS4 Host

An independent, static dashboard for PS4 firmware notes and host navigation.

## What's included
- Responsive Migo-branded firmware selector.
- Best-effort browser detection with manual firmware selection.
- Service-worker caching for the dashboard shell only.
- GitHub Actions workflow for GitHub Pages deployment.

## Important status
This starter repository does **not** contain or execute console exploits, GoldHEN binaries, firmware patches, or Sony proprietary files. The launch button currently opens the referenced upstream community host at https://patnawa.github.io/GoldhenPS4/. The selected firmware is informational and does not automatically verify compatibility.

Before adding any exploit or payload assets, verify the exact upstream source, integrity, license, and compatibility for the target firmware. Do not assume that a firmware label means the full exploit chain is available.

## Deploy
1. In GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The workflow in `.github/workflows/pages.yml` deploys the repository on each push to `main`.
4. After the workflow succeeds, the site is normally available at:
   https://mohamedmagdyhassan99-dev.github.io/Migo-PS4-Host/

This is an independent community project and is not affiliated with or endorsed by Sony.
