# MIGO Host vendor component catalog

## Upstream source snapshot copied into MIGO

- Upstream: https://github.com/X-F1REBALL-X/ps4-jb
- Inspected upstream commit: `e915ba6cf3de1d0d8a9713b8817471a61e7a8512`
- Repository license: AGPL-3.0; the full upstream license is copied to [upstream/LICENSE](./upstream/LICENSE).
- Upstream README: [upstream/UPSTREAM-README.md](./upstream/UPSTREAM-README.md)
- Live upstream host: https://x-f1reball-x.github.io/ps4-jb/

A source snapshot of the upstream HTML, JavaScript runtime, exploit stages and supporting source files has now been copied under `host/vendor/upstream/`, preserving the upstream directory layout. The copied files are a source archive/reference inside MIGO; they are **not yet wired into the public MIGO host runtime**.

## What is and is not included

- **Included:** AGPL-3.0 license text, upstream README, host HTML, JavaScript source tree, stage source, worker scripts and cache manifest.
- **Not included:** `host/src/ps4/payload.bin`, `host/1405/goldhen.bin`, and `host/1405/f.ttf`.
- **Not ready:** independent offline exploit launch, GoldHEN loading, or automatic installation. The MIGO shell service worker still caches the MIGO interface/catalog, not the upstream runtime or binaries.

The upstream repository declares PS4 firmware 9.00–14.05, GoldHEN v2.4b19 for 9.00–14.04 and v2.4b19.3 for 14.05. It reports PS4 Pro 14.04 as unsupported. These are upstream claims, not MIGO hardware test results.

## Binary files needed to continue

Please download the upstream source archive from:
https://github.com/X-F1REBALL-X/ps4-jb/archive/refs/heads/master.zip

From the archive, the only files needed for the next binary review are:
1. `host/src/ps4/payload.bin`
2. `host/1405/goldhen.bin`
3. `host/1405/f.ttf`

Upload those three files here (or upload the ZIP if easier). I can then inspect the actual file hashes and metadata, compare them with the recorded upstream blob IDs, and prepare the MIGO-side packaging plan. Uploading them does not by itself establish permission to redistribute; we will preserve attribution and keep the public runtime disabled until that is resolved.

See [package-manifest.json](./package-manifest.json) for the inspected upstream inventory and Git blob identifiers.
