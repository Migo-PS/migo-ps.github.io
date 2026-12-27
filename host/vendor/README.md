# MIGO Host vendor component catalog

This folder records the upstream PS4 host package selected for MIGO integration.

- Upstream: https://github.com/X-F1REBALL-X/ps4-jb
- Upstream commit inspected: e915ba6cf3de1d0d8a9713b8817471a61e7a8512
- Upstream license file: AGPL-3.0 (retain the full license and notices when conveying covered source)
- Live upstream host: https://x-f1reball-x.github.io/ps4-jb/
- Source archive: https://github.com/X-F1REBALL-X/ps4-jb/archive/refs/heads/master.zip

The upstream README declares firmware 9.00–14.05, GoldHEN v2.4b19 for 9.00–14.04 and v2.4b19.3 for 14.05. It explicitly reports PS4 Pro on 14.04 as unsupported. These are upstream claims, not MIGO hardware test results.

## Important integration status

No upstream exploit, GoldHEN, or payload binaries are copied into this MIGO repository by this commit. The GitHub connector available to this workflow cannot transfer binary blobs. In addition, the upstream repository credits separate contributors and the GoldHEN team, so binary-specific notices and redistribution scope must be retained/confirmed before mirroring those assets.

The MIGO UI exposes the upstream source/archive and a firmware-gated launch link. The offline service worker caches only MIGO's own shell and this catalog; it does not cache or execute exploit files.

See host/vendor/package-manifest.json for the inspected file inventory and upstream Git blob identifiers.
