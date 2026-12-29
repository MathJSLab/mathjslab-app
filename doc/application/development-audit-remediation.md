# Development dependency audit remediation — 1.26.0

The application development audit was reduced from **30 reported package
entries to zero** without changing its production dependency graph. The clean
isolated installation and the updated app checkout both pass the full audit,
production audit and `npm ls --all`. No sibling repository was modified. The
app and sibling Git staging remain unchanged; no commit or publication was
performed.

Evidence paths below refer to `test-results/development-audit-SbnY0A/` in the
app checkout. The baseline was captured on 2026-12-29 at `15:40:30.871Z`, on
app branch `main`, HEAD `22dae49d825abe0e81629e340969e304384a3ed7`, with empty
staging. Pre-existing working-tree changes were recorded and retained.

## Findings and the corrected chains

`audit-before.json` contains 22 moderate and eight high package entries. These
are propagated dependency findings from **five package families and 13 unique
advisory URLs**. The production audit was already zero and remains zero. This
report addresses that observed advisory set; it does not make a remediation
claim for other upstream release-note items outside those 13 URLs.

| Family      | Implicated development chain and old instances                                             | Concrete resolution after remediation                                               | Advisory URLs in the baseline                                                                                                                                                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `glob`      | Jest/Babel coverage and `replace-in-file`; `13.0.7` and nested `10.5.0`                    | `14.0.9`                                                                            | [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c)                                                                                                                                                                                                                               |
| `minimatch` | `glob` and `test-exclude`; nested `10.2.6` and `9.0.9`                                     | Existing healthy `11.0.28` reused                                                   | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4)                                                                                                                                                                                                                               |
| `parse5`    | `jest-environment-jsdom` → `jsdom 26.1.0` and `@types/jsdom 21.1.7`; two `7.3.0` instances | `8.1.1`                                                                             | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84)                                                                                                                                                                                                                                                                                                         |
| `css-what`  | `html-webpack-plugin` → `pretty-error` → `renderkid`; nested `6.2.2`                       | Existing healthy `8.1.0` reused through `css-select 7.0.0`                          | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)                                                                                                                                                     |
| `domutils`  | The same error formatter through `css-select`/`htmlparser2`; nested `2.8.0`                | Existing healthy `4.1.2` reused through `css-select 7.0.0` and `htmlparser2 11.0.0` | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) |

Only five override selectors were added to the app manifest; its original
overrides, direct dependency ranges, scripts and Node requirement were kept:

```json
{
    "glob@>=9.0.0 <14.0.6": "^14.0.6",
    "test-exclude@7.0.2": {
        "minimatch": "^11.0.8"
    },
    "jsdom@26.1.0": {
        "parse5": "^8.1.1"
    },
    "@types/jsdom@21.1.7": {
        "parse5": "^8.1.1"
    },
    "renderkid@3.0.0": {
        "css-select": "^7.0.0",
        "htmlparser2": "^11.0.0"
    }
}
```

The `glob` selector is interpreted by npm against intersecting dependency
ranges; it is not merely a filter on installed version numbers. Its current
consumers and scope are recorded in
`glob-investigation/override-semantics-observation.json`. The overrides cross
some consumer-declared major ranges, so compatibility was checked through the
real consumers rather than inferred from an audit count alone.

The app-scoped overrides retain the direct Jest packages, `jsdom 26.1.0` and
the Jest environment. `parse5 8.1.1` is ESM-only, but its synchronous public
APIs work through jsdom's CommonJS `require` on the tested Node runtime. Its
`entities 9` dependency requires Node 20.19+, within the app's declared
`^22.18.0 || >=24` range. Upgrading to jsdom 31.3.0 would impose a stricter
Node floor and was unnecessary here.

## Lockfile and installation review

`lock-review.json` confirms that **all 257 production-reachable lock records
and their dependency edges are unchanged**, including optional/shared
production records and all recorded integrities. Root production dependency
specifications are unchanged. The lock contains 45 changed nonroot records, all
development-only: two added, 41 removed and two changed. Its total record count
changes from 1,292 to 1,253; these counts include the root and are not physical
installation counts or 45 independent upgrades.

Early proposal snapshots retained stale nested records despite the new override
rules. In particular, the first parse5 probe detected jsdom still loading
`7.3.0`; merely installing an `8.1.1` copy elsewhere did not remediate that
chain. Only stale overridden development records in the temporary lock were
invalidated, and npm regenerated their resolutions, registry integrities and
metadata from the reviewed rules. Fresh
`npm ci --ignore-scripts --no-audit --no-fund --legacy-peer-deps=false` then
installed 1,138 packages.

The initial proposals, normalization observations and failed checks remain
available alongside the successful V2 results. Relevant evidence includes
`lock-normalization.json`, `proposal-lock-before-jsdom-normalization.json`,
`parse5-investigation/parse5-jsdom-compatibility.json`,
`parse5-investigation/parse5-jsdom-compatibility-v2.json`,
`audit-after-v2.json`, `audit-production-after-v2.json` and
`npm-ls-after-v2.json`.

The validated manifest, lock and three regression tests were copied to the app
checkout with hashes matching the isolated proposal. Root installation safety
inspection found no links in its dependency tree. The checkout was updated with
`npm install --ignore-scripts --offline --no-audit --no-fund --legacy-peer-deps=false`;
it exited 0 and left the copied manifest and lock hashes unchanged.
`root-installation-result.json` records the operation.

The final manifest uses the repository's CRLF formatting; its parsed data and
the lock remain equal to the validated proposal.

At `2026-12-29T16:17:46.503Z`, `root-installation-verification.json` passed:
root full audit zero, production audit zero, `npm ls --all` exit 0,
`verify:publication:config` reporting `ready: true`, and the three new
regression tests passing. The installed checkout and the clean fixture thus
both demonstrate the corrected tree, not just a zero lockfile-only report.

## Positive compatibility and validation

The validation host is Node `26.12.1` with npm `12.2.0`, using private runtime
dispatch and startup verification. At that remediation checkpoint the declared
Node range was `^22.18.0 || >=24`; its minimum was not executed. The subsequent
[CI toolchain correction](release-validation-1.26.0.md#ci-toolchain-follow-up)
aligns automation and declared host requirements with npm 12.2.0 while
retaining all package records and overrides. All compatibility inputs are
small, ordinary local fixtures. No advisory payload, vulnerability reproduction
or resource-exhaustion test was used.

The three app regression tests cover the actual dependency owners:

- `development-glob-compatibility.test.mjs`: real Jest/Babel `test-exclude`
  selection, synchronous/asynchronous glob results, hidden/excluded files and
  `replace-in-file` formatting dry runs that leave the test files unchanged.
- `development-jsdom-compatibility.test.mjs`: Jest-owned jsdom and parser entry
  points, CJS/ESM interop, valid Unicode, templates, table fragments,
  SVG/MathML namespaces, serialization and source locations. The separate probe
  also checked `Token.Location` with TypeScript and `skipLibCheck: false`, with
  zero diagnostics.
- `development-html-error-formatting.test.mjs`: real `html-webpack-plugin`
  error formatting into readable text, HTML and JSON. It requires the formatter
  to succeed, so returning the original Error as fallback cannot masquerade as
  a successful formatting check.

| Check in the isolated app                                                    | Result                                                                          |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Preparation and lint without fixes                                           | Passed; only the existing console warning                                       |
| Documentation, catalogue coverage and types                                  | Passed                                                                          |
| Jest with Babel coverage instrumentation                                     | 15 suites, 67 tests passed                                                      |
| Infrastructure, including the three new regressions                          | 34 tests passed                                                                 |
| Legacy Markdown tests                                                        | 16 tests passed                                                                 |
| Standalone Markdown, diagnostic observation Worker and production app builds | All three passed                                                                |
| Deployed HDL asset check                                                     | All 32 files byte-identical to the installed distribution                       |
| Core identity and build input fingerprints                                   | All three distributions match                                                   |
| Emitted asset validation                                                     | 431 JavaScript-family files parsed; 18 Wasm files validated; zero invalid files |
| Core/prompt/Plotly/public API/Worker browser checks                          | 15 passed across Chromium, Firefox and WebKit                                   |
| Optional renderer chunks, including MathJax, Graphviz and Verovio            | Six passed across those browsers                                                |
| Full and production npm audits; installed tree                               | Both zero findings; `npm ls --all` passed                                       |

The 21 browser checks have zero failures and zero skips. Their exact selected
files and patterns are recorded in `browser-smoke-results.json` and
`renderer-smoke-results.json`; they are targeted checks, not the complete
browser matrix. `checks-results.json`, `builds-results.json` and the
compatibility subdirectories record the other results. Source fingerprints
before and after validation builds matched at
`ce716c9342c82a487f718d2ed3da648c4f6a93310f0e4f4eb0ae90ba95d7e295`.

The table above records the original focused remediation validation. A
subsequent **new clean installation of the exact corrected public manifest and
lock passed the full unchanged `test:candidate`** from
`2026-12-29T16:45:22.962Z` to `2026-12-29T17:28:14.469Z`, with
`sourceChanges: []`. It includes the complete 339-case browser matrix (328
passed, 11 existing skips, zero failures), all 77 production HDL cases and
1,464 educational executions. Both audits remain zero and `npm ls --all` passes
without invalid resolutions. The previous post-remediation full-gate gap is
closed. The [current candidate record](release-validation-1.26.0.md) documents
the new evidence in `test-results/audited-candidate-1.26.0-jcwrEv/`; the
focused results, output comparisons and preservation history below remain
attributable to the original remediation fixture.

## Build output comparison and artifact selection

An unchanged production lock graph is not a claim of byte-identical builds.
`distribution-comparison-summary.json` reports 3,599 identical common paths,
four changed common paths, ten added paths and ten removed paths. Full output
identity and complete JavaScript byte identity are both false.

The documented Worker output subset, all ten `.mjs` files and all 18 Wasm files
are byte-identical to the prior validated fixture. Other outputs include new
chunk filenames/hash references, embedded fixture path URIs and remaining
minified app-entry differences. The classification in
`distribution-difference-classification.json` explains observed substitutions;
it is not a proof of behavioral equivalence. Syntax validation, core/adapter
input fingerprints and the selected browser checks are separate evidence.

The rebuilt outputs are under `app/dist/` in this evidence directory. The
observation bundle in `markdown-test-worker/` is diagnostic test output,
excluded by `.npmignore`, not a production deployment requirement. The
checkout's pre-existing `dist/` and `report/` are preserved and do not contain
this rebuild. Deploy matching validated production assets and actual production
Workers together; include standalone Markdown when deploying that component,
without mixing old checkout chunks with the new output set.

## Final preservation and handoff

All earlier proposal, install, audit, compatibility and comparison snapshots
are retained, including failures and their corrected V2 results. The engine
tarball and receipt are protected inputs, not remediation targets. No staging,
commit, push, package publication or deployment was performed by this work.

The final preservation audit allows only the ten documented app source changes:
manifest, lock, three compatibility tests, changelog, documentation index and
three release/audit records. It checks the existing app outputs, engine
archive/receipt, sibling sources, Git indices and the applied proposal. Results
are retained in `preservation-audit-final-v2.json`; post-documentation link,
formatting, diff and configuration results are in
`documentation-checks-v2.json`.

The package advisories observed in the baseline are no longer an outstanding
audit blocker in either installation. Review the current evidence and final
diff before any separately authorized release action. The local TS7 source
handoff and deployment decisions recorded in the release preparation guide
remain separate from this app-only development dependency remediation.

Reevaluate these scoped overrides when their upstream consumers change. In
particular, npm matches the glob selector against intersecting dependency
ranges, and the exact parent selectors retain the reviewed consumer versions.
Remove an override when upstream supports the corrected dependency and a clean
installation, audits and compatibility checks confirm the replacement. These
app-owned metadata and tests do not require another organization propagation.
