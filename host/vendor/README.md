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

## Uploaded binary verification (2026-12-27)

The user supplied the upstream ZIP. All three files below were found and their Git blob SHA-1 values exactly match the upstream inventory. SHA-256 values are recorded in `package-manifest.json`.

- `host/src/ps4/payload.bin` — 324,984 bytes — SHA-256 `7d5985ae6ffd22d66f2a25dd56d0ce3212f87fdd4e67bd7d309401bba2991870`
- `host/1405/goldhen.bin` — 326,808 bytes — SHA-256 `5c7b538a208b511785b803f37e285a403fbc2995f71a67ea7cea9b0c95f417cd`
- `host/1405/f.ttf` — 32,768 bytes — SHA-256 `2efdae542f366a838a5750fcfceba685e370e6fa70b5b0f86b3118ff9cf2abac`

## Remaining integration gate

The binaries are verified as exact copies of the upstream ZIP, but are not yet committed to the public MIGO repository. The GitHub connector available here can write UTF-8 text files but does not support binary uploads. Also, the upstream README credits the GoldHEN team separately; the AGPL-3.0 repository license alone does not establish every binary/font's redistribution terms. Keep the runtime disabled until binary upload, notices and redistribution scope are resolved.

See [package-manifest.json](./package-manifest.json) for the inspected upstream inventory and Git blob identifiers.


## Isolated runtime staging (2026-12-27)

A complete 27-file snapshot of the upstream `host/` tree from commit `e915ba6cf3de1d0d8a9713b8817471a61e7a8512` is staged under `host/runtime/`. The original relative paths are preserved so the runtime's local script, worker, font, payload, and GoldHEN references resolve within that directory. The MIGO host has a firmware-gated link to this isolated local entry point, while retaining the upstream fallback.

The service worker cache was advanced to `migo-host-shell-v4` and the offline cache list now includes the MIGO shell plus all 27 runtime assets. This is static asset staging only: cache installation has not yet been verified in a user's browser, and runtime execution, firmware compatibility, GoldHEN loading, and offline exploit operation have not been tested on physical PS4 hardware. Do not describe the package as jailbreak-ready until those tests pass.
