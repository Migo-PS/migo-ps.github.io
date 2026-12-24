# MIGO PS4 Host

MIGO is an independent firmware-compatibility dashboard and launcher for a community-maintained PS4 host.

## Current behavior
- Firmware selector covering the versions listed in the upstream host's published compatibility table.
- Clear warnings for firmware 14.01 (the upstream host refuses before kernel writes) and 14.03 (unsupported).
- Link to the upstream community host: https://patnawa.github.io/GoldhenPS4/g2all/
- Service-worker caching for the MIGO dashboard shell only. The upstream host manages its own cache.

## Important limitations
MIGO does not contain or execute exploits, GoldHEN binaries, firmware patches, or Sony proprietary files. The launch link opens the upstream host in a new tab. Firmware compatibility is copied from that project's published README and has not been independently tested by MIGO. A listed version is not a guarantee of a successful run.

Upstream source and compatibility notes: https://github.com/patnawa/GoldhenPS4

Before using any community host, review its current release notes, source, integrity information, and license. Do not update console firmware just to use a host. MIGO is not affiliated with or endorsed by Sony.

## Deploy
GitHub Pages is configured to deploy from the repository's GitHub Actions workflow on pushes to `main`.

Public site: https://migo-ps.github.io/
