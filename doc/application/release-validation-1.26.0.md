# Post-remediation candidate validation — 1.26.0

The unchanged `npm run test:candidate` passed all eight steps in a **new clean
installation containing the development audit corrections**, with exit 0 and
`sourceChanges: []`. It ran from `2026-12-29T16:45:22.962Z` to
`2026-12-29T17:28:14.469Z`. This supersedes the earlier pre-remediation
candidate as the current complete validation record. See
[release preparation](release-preparation-1.26.0.md) for the remaining release
review and [audit remediation](development-audit-remediation.md) for the
dependency changes.

Evidence paths below are relative to
`test-results/audited-candidate-1.26.0-jcwrEv/`. The unmodified original report
is `app/test-results/candidate-AC5Jgu/report.json`, with SHA-256
`2650c09964fb5d53ca07754dd8fb0c700c249dcdf8558b37e79714886ff32a30` and source
fingerprint `e10de6988e8208f8b289d2b0c1aaa2e6ff9ca649c3dbb4693a6693bd738a3955`.

## Exact public inputs and isolation

At this gate the app was `1.26.0`, with public declarations `mathjslab: ^3.0.0`
and `mathjslab-markdown: ^0.13.1`. The working manifest and lock were copied
**byte for byte**, with no substitutions, dependency updates, lock regeneration
or sibling links. The frozen lock SHA-256 is
`5d1ef48277bc0990b5ca24d7e80d0f588a5cf4ba41f5697c0542296e6943ee74`; the
candidate script SHA-256 remains
`f0647e93e3cb451ebef657c07733d3d5d39f086e8b9c41d06b2b0c63bdd73ce9`.

The inspected install command was
`npm ci --ignore-scripts --no-audit --no-fund --legacy-peer-deps=false`. It
installed 1,138 packages using its own initially empty npm cache, physical
dependency tree, temporary directory, outputs and test evidence. Installation
scripts were disabled; the explicit `build:script`, `build:eleventy`,
`build:assets` and `lint -- --no-fix` preparation steps then passed before
freezing. Lint reported zero errors and the existing `src/main.ts:123` console
warning.

The installed engine is the locked **public registry** `3.0.0` payload. The
cache archive and all 127 package files match the current preserved local
engine tarball and adjacent `release.json`:

- Original archive:
  `../mathjslab/test-results/npm-release/mathjslab-3.0.0/mathjslab-3.0.0.tgz`.
- Archive SHA-256:
  `cfc866cbc7af8c7445b39bf2217aecb1ea9b84b07cf21397aede0560bc709c5a`.
- Receipt SHA-256:
  `f52867e2af8b46425f58c9998e10dcbbb9fcc3fb8947760b4e0a2dc6b2b1b01f`.
- SRI:
  `sha512-oHGuA6gWyXDK/8/277Bx6NPT7e1MvtqrFkkDU8YB9ab8AAJlmwgbICCvyHnnB2Jt1pciu1csg51FWZoegTIjRg==`.

Both originals and their new preservation copies are intact. Neither an older
archive nor a local engine origin replacement was used for this installation.
The original public root lock was installed directly.

Public Markdown `0.13.1` declares engine `^3.0.0`. Its SRI is
`sha512-2UJbOUDdABSa6mnrzulwzCvbqtDzHI5YcOCi1m78pY6SkEvsnJqLYT7QdVoGY+uaKEpfIf/HzILqfNkN0K1/RQ==`.
All 1,364 installed files match its integrity-verified archive in the new
cache. One engine, one Marked `18.4.5` and the correct DOMPurify `3.5.2`
browser ESM resolution serve their real consumers. No dependency links escape
the fixture. `dependency-attestation/public-graph-attestation-v2.json` records
the full payload comparisons, real dependency owners and corrected resolutions
for glob, minimatch, parse5, css-what and domutils.

Full and production `npm audit` both exited 0 with **zero findings**;
`npm ls --all` exited 0 without invalid resolutions or reported problems. See
`after-audit-results.json`, `audit-after.json`, `audit-production-after.json`
and `npm-ls-after.json`. These describe the new physical installation, not only
a lockfile audit.

The host is Node `26.12.1` and npm `12.2.0`. Private dispatchers, a startup
guard and `runtime-chain-proof.json` verify the actual child runtime and nested
npm by name. The compiler wrapper package is `@typescript/typescript6 6.0.2`,
reexporting the classic `@typescript/old` API `6.0.3`; native TypeScript
`7.1.2` loads its `/sync` and `/fs` entries. Webpack is `5.114.5`, ts-loader
`10.0.1`. These package and API versions have distinct meanings; no compiler
package was changed by this run.

## Complete candidate results

| Original step                 | Result                                                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `build:test-browser`          | Passed: standalone Markdown, diagnostic observation Worker and production app                               |
| `test:checks`                 | Passed: docs, catalogue coverage, types, 15 Jest suites/67 tests, 34 infrastructure and 16 legacy tests     |
| `test:examples:run`           | Passed: 488 templates, 1,464 locale executions, 1,023 result checks, 75 native plots and 327 Markdown loads |
| `verify:hdl:assets:built`     | Passed: all 32 deployed HDL files match their installed inputs byte for byte                                |
| `verify:runtime:distribution` | Passed: core identity and all three distribution input fingerprints agree                                   |
| `test:browser:all:run`        | Passed: 328 passed, 11 skipped, 0 failed out of 339                                                         |
| `test:hdl:browser`            | Passed: 77 production cases, confirmed by CLI and structured JSON                                           |
| `measure:markdown`            | Passed: JavaScript/Wasm inventory and gzip measurements written                                             |

| Browser  | Passed | Skipped | Failed |
| -------- | -----: | ------: | -----: |
| chromium |    110 |       3 |      0 |
| firefox  |    108 |       5 |      0 |
| webkit   |    110 |       3 |      0 |

The full matrix used one worker, zero retries and no filtering, assertion or
timeout changes; its duration was 1606.082 seconds. The 11 existing skips are
six opt-in HDL wrappers, three live OSM cases and two Firefox WebGL host
limitations. The separate production HDL gate ran all 77 cases. Minimum
supported Node versions and the live OSM opt-in were not executed in this run.

The app-owned Plotly renderer, prompt sessions, number/decimal backend
switching, real browser and Dedicated Worker execution, resumable waits and AST
array-literal effects are covered by the unchanged checks and full browser
matrix. No runtime source or test was edited during this validation.

Each production build reports three known dependency/performance warnings;
standalone Markdown includes the ELK strict-mode warning. The supplemental
single syntax scan accepted all 431 emitted JavaScript-family files (421 `.js`,
ten `.mjs`) and all 18 Wasm files, with zero invalid files. The three
configurations retain the explicit Terser backend, minimizer `5.16.3` and
Terser `5.51.4`. See `bundle-syntax-report.json` and
`bundle-syntax-summary.json`.

The standalone measurement covers 226 `.js`/Wasm files: 113,534,894 raw bytes
and 29,779,860 gzip bytes. The entry alone is 10,414 bytes (4,311 gzip bytes),
excluding shared/lazy resources. These inventory measurements are not total
startup network or memory cost. The original generated measurements are in
`app/test/result/chunk-baseline.json`; the read-only aggregate is
`completed-gate-metrics-browser-hdl-chunks.json`.

## Preservation and release handoff

The baseline captured all four repositories' branches, HEADs, index bytes,
staging and Git-visible source hashes. Initial preservation confirmed 1,646
byte-identical fixture files and one preserved pre-existing absence, with
**zero manifest or lock rewrites**. The 3,155 pre-existing checkout `dist/` and
`report/` files, current engine archive/receipt and prior evidence remain
intact. The private Git routing permits only exact read queries using a
disposable index; no global Git routing or real index update was used.

The current complete production output set is `app/dist/` in this evidence
directory. Include actual production Workers, chunks, Wasm and HDL assets;
include `markdown-document/` when deploying the standalone component. The
`markdown-test-worker/` observation bundle is diagnostic evidence excluded by
`.npmignore`, not a deployment requirement. Root outputs are older and were
preserved. Select one complete validated output set without mixing its chunks
with another build. No whole-build byte-identity claim is made.

The original candidate ended with `sourceChanges: []`. Only this report,
`release-preparation-1.26.0.md` and `development-audit-remediation.md` were
updated afterward in the app source. Earlier texts are retained in
`docs-before/`. Final preservation is recorded in
`preservation/preservation-audit-final.json`; documentation, publication
configuration, runtime controls and read-only Git routing are checked in
`final-review/documentation-checks.json`. The auxiliary attestation V1 is
retained; V2 corrects its wrapper-versus-delegated-TypeScript version assertion
without changing the installation. The original complete candidate required no
retry.

The full post-remediation gate and zero-audit installation close the previous
validation gap. No sibling, staging, preserved artifact, commit or publication
was changed during that validation.

## Subsequent GitHub publication review

The final diff review found no runtime, test or dependency blockers. It
corrected current instructions in the three READMEs, marked the migration's
older archive/link checkpoints as historical, aligned the sanitizer guidance
with public Markdown 0.13.1 and clarified the release notes and handoff. The
runtime sources, build configuration, tests, manifest and lock were unchanged
at that review; no full candidate rerun is claimed for those documentation-only
edits. The later CI toolchain correction below changes automation and root
engine metadata while retaining the complete resolved package graph.

The user subsequently authorized the app commit and push to
`MathJSLab/mathjslab-app` on `main`, including its existing integrations. The
review checks and publication receipt are retained under
`test-results/release-review-1.26.0-2QqfKa/`. The existing TS7 organization
source handoff, hosting requirements, any separate npm publication, release tag
and manual site deployment are described in
[release preparation](release-preparation-1.26.0.md). The sibling repositories
and preserved artifacts remain protected during this GitHub publication.

## CI toolchain follow-up

The first published commit, `83f40f4`, reached GitHub successfully. Its
[initial Actions run](https://github.com/MathJSLab/mathjslab-app/actions/runs/52577310353)
failed during `npm ci --ignore-scripts`, before any application tests. The
runner used Node 22.23.5/npm 10.9.9 and reported `EUSAGE` for old glob 13/10
and minimatch 10/9 resolutions absent from the corrected lock. That older npm
override matcher does not reproduce the dependency selection validated by npm
12.2.0. The failure is not a passed remote gate or an application assertion
failure; its logs are preserved in the release-review evidence.

GitHub Actions and CircleCI now install npm 12.2.0 explicitly before `npm ci`
and use Node 26.12.1. The published `cimg/node:26.12.1` image was verified in
the registry. Netlify receives only `NODE_VERSION` and `NPM_VERSION` pins in
`netlify.toml`; its existing build command and output selection are not
replaced. These are the supported
[Netlify dependency variables](https://docs.netlify.com/build/configure-builds/manage-dependencies/).

The current host requirements are Node `^24.15.0 || >=26` and npm `>=12.2.0`.
The Node floor satisfies npm 12.2.0 and the renderer dependency requiring Node
24+. Manifest and root lock engine fields changed; all **1,252 nonroot lock
records, concrete versions, integrities and dependency edges are unchanged**,
including the 257 production records. No security override was removed and no
package downgrade or dependency update was applied. Runtime sources, tests and
the three production bundle configurations remain identical to the original
eight-step candidate.

The follow-up installation/configuration checks and remote CI outcomes are
recorded separately under `test-results/release-review-1.26.0-2QqfKa/`; they do
not relabel the original candidate as a fresh full run. The revised Node
minimum and live OSM opt-in remain unexecuted coverage limits.
