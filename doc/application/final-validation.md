# Final validation with local organization resources

This record describes the frozen candidate tested below. Later dependency
changes and the 1.26.0 handoff are tracked in
[release preparation for 1.26.0](release-preparation-1.26.0.md); this result
does not approve the changed development or future public dependency graph.

The complete local candidate gate passed on 2026-12-28 with the updated local
organization resources. This report supersedes the earlier limited migration
checkpoints in [the migration guide](../engine-3.0.0-migration.md).

Evidence paths below refer to `test-results/final-validation-wp60tk/` in the
app checkout. The isolated installed app is
`test-results/dependency-update/app/`. No staging changes, commits or
publication were made.

## Inputs and isolation

- App baseline: `main`, HEAD `22dae49d825abe0e81629e340969e304384a3ed7`.
- Organization baseline: `main`, HEAD
  `bc8f9c15219f9ceb1225dba8c7efe159ee8ec6f7`. Staging was empty in both
  baselines; pre-existing worktree changes were recorded.
- Engine input: the preserved local
  `../mathjslab/test-results/npm-release/mathjslab-3.0.0/mathjslab-3.0.0.tgz`
  and its adjacent `release.json`; the archived older tarball was not used.
- Engine receipt: version `3.0.0`, tag `latest`, SHA-1
  `cba90b7bf0353dd9f58abb144dbbbaf57ff56fad`, SRI
  `sha512-Mjh8LuY8cQFzfMIVbpRd6jv4jMRumSlB9inFe6VKL14VMNdU+BfJUowdxO967gRzO+N0w7Gq0x6DXGhh61iSlA==`.
- Markdown input: private frozen snapshot at
  `markdown-current/snapshot-475834a2cc364240`, verified and frozen at
  `2026-12-28T18:40:10.752Z`; source fingerprint
  `475834a2cc364240294efac3f5ecd282fb477aab507acce6c3a8a6da92121340`. This is a
  source-inventory hash, not npm artifact integrity. Installed payload matches
  341 JavaScript files and 113 declarations, with matching package metadata.
  The development manifest still says `0.12.0`; this differs from public
  `0.12.0`.
- The fixture uses local engine/Markdown artifacts temporarily. The public app
  declaration is `mathjslab: ^3.0.0`; Markdown remains
  `file:../mathjslab-markdown`. One core and one Marked resolution were
  verified. See `markdown-current/verification-report.json`.
- Node `26.12.1`; classic TypeScript API `6.0.3`, native compiler `7.1.2`,
  `ts-loader 10.0.0`; native `/sync` and `/fs` entry points loaded
  successfully.
- Local organization input, distributed and app manifests are byte-identical.
  Real clean/copy replay copied 99 resources and preserved 13 app-owned files.
  See `organization-sync-final.log` and fixture
  `report/organization-sync-ZSb11K/{clean,copy}.log`. The app's Plotly
  renderer, Eleventy entry and ESLint configuration remain app-owned.
- Preparation used inspected package scripts; see `prepare-results.json` and
  `prepare-tsx.log`. Git source enumeration uses a private read-only preload
  and disposable index copy; global Git environment overrides are not used.

## Adaptations and established checks

- Removed the obsolete Mermaid 12 D3 side-effects workaround and its specific
  infrastructure test. Mermaid 13 uses Mermaid Max and an explicit HTML-labels
  plugin. The real tooltip browser regression and all 339 matrix cases remain
  intact.
- Updated only the legacy test harness to mock `createMermaid`, asynchronous
  plugin registration and the HTML-labels loader. Source preservation,
  isolation, laziness, errors and disposal assertions remain. Focused legacy
  checks: 16/16.
- Selected `MinimizerPlugin.terserMinify` explicitly in all three build
  configs. Added direct dev dependency `minimizer-webpack-plugin: ^5.16.3`,
  already present transitively; installed plugin `5.16.3`, Terser `5.51.4`. No
  dependency downgrade.
- Previous Webpack native output malformed ELK syntax, removed an ABC font
  assignment and changed Verovio await/property precedence. Original sources
  and installed APIs were valid; app and standalone outputs exhibited the
  defects. See `browser-functional-failures.json`, `bundle-syntax-report.json`
  and `minifier-before/assets/manifest.json`; old browser traces are preserved
  under `minifier-before/browser-failures/` with a hash manifest.
- After Terser, a fresh offline syntax pass accepted all 421 current JavaScript
  assets: 203 app, 217 standalone and one dedicated worker; 85,279,523 bytes.
  See `bundle-syntax-after-terser-report.json`. Two invalid older app chunks
  are outside current stats; the physical tree retains 239 unlisted older
  files.
- Installed-engine contract smoke passed: column-major pages versus codec-v1
  row/page transport, decimal precision 50, heterogeneous cells, AST literals,
  callback descriptors, writable array identity and overwide-row rejection. See
  `contracts-smoke.json`.
- `npm run lint -- --no-fix`: exit 0, zero errors, one existing `no-console`
  warning at `src/main.ts:123`. See `lint-after-terser-result.json` and its
  log.
- `npm ls --all`: exit 0, no problems. Terser selection changed no installed
  lock nodes; only direct dependency metadata was added. See
  `dependency-graph-after-terser.json`.
- Audit at `2026-12-28T18:43:37.845Z`: exit 1, 30 development-only advisory
  entries (22 moderate, 8 high), no critical entries. This is an outstanding
  finding, not an audit pass. Proposed automated fixes require downgrades
  outside declared ranges; none were applied. See
  `pending-summary-currentMD.json`.

## Browser provenance and complete final gate

Playwright `1.66.1` uses official Chromium/Headless Shell `161.0.8219.4`
(revision 1260), Firefox `162.0.1` (1589) and WebKit `27.2` (2413). The earlier
full matrix ended with 212 passed, 117 failed and 10 skipped: six functional
Chromium/Firefox failures above, plus separate WebKit environment failures
(initial navigation timeout and subsequently missing executables).

WebKit was recovered into a workspace cache without an executable override: all
364 files match a fresh official installation; the old 362 existing files also
matched, with two executables missing. Three HTTP/fetch/click/screenshot
contexts and five minutes of hash monitoring passed. The original disappearance
cause remains undetermined. This smoke does not replace the matrix. See
`browser-recovery/recovery-summary.json` and
`browser-recovery/official-comparison.json`.

The unchanged `npm run test:candidate` passed all eight steps, from
`2026-12-28T20:14:36.281Z` to `2026-12-28T20:56:36.968Z`. Candidate: fixture
`test-results/candidate-M2Of9q/report.json`; source fingerprint
`8210d6b53ad9474db482dfb5dfb0957c21ac74a1aa9481a6d1a654bb449dd24b`.

| Original gate step            | Final result                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `build:test-browser`          | Passed: standalone Markdown, observation Worker and production app                                               |
| `test:checks`                 | Passed: documentation, catalogue, types, 67 Jest tests, 22 infrastructure tests, 16 legacy tests                 |
| `test:examples:run`           | Passed: 488 templates, 1,464 locale executions, 1,023 result checks, 75 native plot requests, 327 Markdown loads |
| `verify:hdl:assets:built`     | Passed: 32 deployed HDL files byte-identical                                                                     |
| `verify:runtime:distribution` | Passed: installed core identities and all three build fingerprints match                                         |
| `test:browser:all:run`        | Passed: 328 passed, 11 skipped, zero failed; all 339 cases collected across three official browsers              |
| `test:hdl:browser`            | Passed: 77 real production cases, all three locales, VHDL and Verilog                                            |
| `measure:markdown`            | Passed: measurements written to fixture `test/result/chunk-baseline.json`                                        |

Chromium completed 110 cases and skipped three; Firefox completed 108 and
skipped five; WebKit completed 110 and skipped three. The 11 existing skips are
six opt-in HDL wrappers, three live OSM-provider tests and two Firefox WebGL
cases unsupported by the host. Production HDL ran through its dedicated script.
The optional development HDL harness and live OSM requests were not enabled;
deterministic map-provider tests passed. No skips, filters, assertions or
timeouts were changed for this run.

The measured 10 KiB initial entry (4 KiB gzip) excludes its shared/lazy chunks;
it is not the complete runtime download. Webpack size/performance warnings and
the existing standalone netlistsvg/ELK strict-mode warning remain. The analyzer
parse failure did not recur after selecting Terser.

The gate recorded `sourceChanges: []`. Code, build configuration and tests
match the delivered root sources; the only template differences are CRLF/LF
endings in six `.njk` files, with identical normalized content. All 56 browser
source/fixture files retain the recorded baseline hashes. See
`source-fixture-comparison.json`. This final report is checked separately after
the gate, together with the migration-guide link.

The final preservation audit confirms unchanged branches, HEADs, staging and
Git index bytes in app and organization. Engine tarball and receipt are
unchanged; the current Markdown source still matches the frozen snapshot. The
organization contains exactly the three propagated working-tree edits, with
their original propagated hashes. See `preservation-audit/report.json`.

## Coordinated publication work still required

1. At the recorded `2026-12-28T18:31Z` registry check, engine `3.0.0` returned
   E404 (`latest: 2.11.0`). Publish the preserved validated engine artifact in
   a separately authorized release, then verify public version, integrity and
   tag.
2. Public Markdown `0.12.0` already exists and has optional peer
   `mathjslab: ^2.10.0`. Choose a new unused Markdown version for the changed
   code and engine-3 contract; public `0.12.0` cannot be overwritten. Release
   matching validated contents.
3. Choose the app release version and reconcile `Unreleased` notes; current app
   version `1.25.0` does not select the next release. Replace the sibling
   Markdown link with the chosen public version, regenerate the public lock,
   then run clean `npm ci` and the full candidate gate against registry
   artifacts. Use clean build output so obsolete chunks from this diagnostic
   fixture are not packaged.
4. Keep the 30 development advisories visible for maintainer review.
5. Integrate the three authorized local organization edits separately:
   `input/resource/mathjslab-app/copy.repo.config.json`,
   `resource/mathjslab-app/copy.repo.config.json` and
   `types/tsconfig.webapp.json`. They prevent overwriting app-owned TypeScript
   configuration and remove obsolete `baseUrl`. Local synchronization is
   validated; prior organization publication is not a technical prerequisite.
   No commit or publication occurred in this run.
