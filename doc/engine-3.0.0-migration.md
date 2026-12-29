# MathJSLab 3.0.0 application migration

The application now uses published `mathjslab ^3.0.0` and
`mathjslab-markdown ^0.13.1`. A fresh installation of the exact public lock,
including the development audit corrections, passed all eight original gates;
see the [current candidate record](application/release-validation-1.26.0.md)
and [release handoff](application/release-preparation-1.26.0.md). The installed
public engine matches the current preserved tarball and receipt. No sibling
links or temporary dependency substitutions remain in the release graph.

The provenance and validation sections below preserve the **earlier migration
history**, including its initial archive integrity, temporary links, audit
counts and limited browser checkpoints. They are not current installation
instructions or a description of the current archive. The intermediate
[local-organization validation](application/final-validation.md) superseded the
initial browser-download limitation; the current candidate supersedes both.

## Source and dependency provenance

The initial app state was branch `main`, HEAD
`22dae49d825abe0e81629e340969e304384a3ed7`, with an empty staging area.
`package.json` and `package-lock.json` already contained uncommitted local
engine and Markdown links. Their baseline copies and diff are preserved in
`test-results/engine-3.0.0/` (ignored local validation evidence). No staging or
commit operations form part of this migration.

The authoritative engine is the local working tree, especially
`doc/numeric-array-model.md`, `CHANGES.md`, its actual exports and packaged
declarations. Its candidate is
`../mathjslab/test-results/npm-release/mathjslab-3.0.0/mathjslab-3.0.0.tgz`,
with the adjacent `release.json`. The archived older tarball is not used. The
initial migration snapshot's candidate integrity was:

```text
sha512-Mjh8LuY8cQFzfMIVbpRd6jv4jMRumSlB9inFe6VKL14VMNdU+BfJUowdxO967gRzO+N0w7Gq0x6DXGhh61iSlA==
```

The public lock entry uses the candidate's exact package metadata and receipt
integrity with the expected npm URL. This prepares the public dependency; it
does not establish that the URL is available. Recheck registry metadata and a
fresh installation after publication. The sibling Markdown development link is
retained. Its original engine lock record reported `2.11.0`; the dependency
refresh reads the current working-tree metadata and records `3.0.0` for that
development graph too. The baseline lock is preserved as evidence. A
coordinated clean installation must replace the development links before the
public app release.

## Application boundaries

`MultiArray.array` is a generic, linear column-major Array; pages occupy
consecutive segments. Do not retain a second row representation in application
state. Row arrays in Plotly requests are presentation payloads. Runtime codec
v1 retains its separate external row/page order and decimal precision contract;
raw `JSON.stringify(MultiArray)` is not that codec.

The installed declarations and current source agree on the callback variants:
`rawMap(M, callback)` passes `(element, columnIndex, row: VectorRef)` in
page/row/column visitation order. `rawMapRowColumn` passes `(element, i, j)`,
where `i` counts rows across pages and `j` is the zero-based column.
`rawMapLinearIndex` passes `(element, index, i?, j?)`, with a column-major
linear `index` and the same row/column coordinates. The borrowed `VectorRef`
has `data`, `offset`, `length`, `increment`; `MatrixRef` has `data`, `offset`,
`rows`, `columns`, `leadingDimension`. These descriptors are public types, not
runtime constructors. Replacing the owner's public `array` does not retarget
borrowed descriptors, and direct array/dimension mutations do not synchronize
shape. Existing flat-array helpers remain public exports.

The app delegates parsing, text and MathML rendering, numeric operations and
runtime transport to the engine. Matrix and cell syntax now uses
`ARRAY_LITERAL`; it must be evaluated before treating it as a `MultiArray`. App
integrations do not call `rawMap`, BLAS or LAPACK, construct syntax literals
manually, or index the old nested numeric storage. The public engine exports
and installed declarations remain the authority for helpers and descriptors.

Plotly rendering consumes `PlotOutputRequest` data produced by the engine. The
app-owned renderer, Eleventy entry and ESLint rules are retained. ESLint only
gains an exclusion for ignored validation results, preventing candidate copies
and their dependencies from being linted as application sources. Jest also
excludes those copies from module discovery to avoid duplicate package names in
the normal working tree. Prettier also leaves validation evidence untouched.

## Isolated validation

The local fixture under `test-results/engine-3.0.0/app/` copies the current app
sources and uses a real npm installation of the specified tarball. Installation
uses `--ignore-scripts --offline --legacy-peer-deps --no-audit --no-fund`. The
three engine runtime dependencies (`antlr4`, `decimal.js`, `globalthis`) are
linked from their existing local installations through explicit temporary
overrides, because the local npm cache lacks their registry metadata. Remaining
app tools are reused from the installed dependency tree.

The fixture has a private copy of the current Markdown distribution, retaining
the sibling development layout and resolving the same installed core as the
app. Only its private dependency metadata changes to `^3.0.0`. The engine
checkout and the original Markdown checkout are read-only inputs. The fixture
manifest and lock use `file:` for the candidate; this is temporary validation
configuration and must not replace the public dependency declaration.

The installation, baseline, artifact hashes and verification logs remain in
`test-results/engine-3.0.0/`. Checks against the installed engine before the
general dependency refresh passed:

| Check                                                             | Result                                                                                                                  |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `test:checks`                                                     | Types, documentation, 67 Jest tests, 22 infrastructure tests and 16 legacy Markdown tests passed                        |
| `test:examples:run`                                               | 488 templates, 1,464 locale executions, 1,023 result checks, 75 native plots, 327 Markdown loads                        |
| `build:script`, `lint`                                            | Passed                                                                                                                  |
| Standalone Markdown, observation Worker and production app builds | Passed; existing bundle-size warnings remain                                                                            |
| HDL assets and `verify:runtime:distribution`                      | Passed; installed core identity and fingerprints match all three builds                                                 |
| Relevant Chromium suites                                          | 45 tests passed, including startup in all locales, real Plotly, both backends and resumable Workers                     |
| Installed-package contract smoke                                  | Codec v1, decimal precision 50, mixed cells, N-D pages, descriptors, AST, writable identity and import rejection passed |

The first fixture setup attempts exposed missing generated JSON and
dependencies of the linked Markdown package. Running Eleventy/assets first and
giving the private Markdown copy the correct dependency tree resolved those
fixture issues. Highlight.js is copied into the fixture, because linking its
JavaScript sources outside the app causes a TypeScript root-directory error
during bundling.

## General dependency refresh

The follow-up request to update all dependencies uses the unchanged `update`
script in a second disposable app under `test-results/dependency-update/`. Its
temporary `.ncurc.json` clears the normal exclusions for Node typings and
Chalk. The local engine candidate and private Markdown distribution stay local;
the public engine dependency remains `^3.0.0` in the project.

The script updated 26 existing dependency ranges, including six major updates:
Node typings 26, IntlMessageFormat 13, Jimp 2, Sass 2, ts-loader 10 and
webpack-cli 8. The Node minimum is now `^22.18.0 || >=24`, as required by the
new CLI. TypeScript 7 removes `baseUrl`; the app does not use local bare
imports or path mappings, so the obsolete option is removed from both build
configurations.

The two compilers have distinct roles. The root `typescript` dependency stays
on the current TypeScript 6 API alias for ts-jest and TypeScript ESLint. The
`tsc` command used by `test:types` and `build:script` comes from the native
TypeScript 7 package; the classic compiler command is named `tsc6`. Bundling
with ts-loader 10 explicitly selects `@typescript/native`, an alias for
TypeScript 7, in the app and observation Worker configurations. ts-loader 10
loads the compiler's `/sync` and `/fs` APIs, which TypeScript 6 does not
provide. Its peer override refers to the root API package because the actual
compiler is selected separately by the loader option. Removing that option
would break the build even if npm accepted the peer metadata. A probe showed
that trying to install TypeScript 7 as the loader's nested peer conflicts with
the root TypeScript 6 dependency.

Registry access uses Node 26 and the Windows certificate store through
`NODE_USE_SYSTEM_CA=1`, with TLS verification enabled. The original attempts
and their access/certificate failures are retained in the local update logs.

The unchanged `npm run update` completed installation, GitHub clone/copy,
cleanup and script compilation in the disposable app. The final fixture uses
the existing `prepare:markdown:local` script to package its private Markdown
copy into `vendor/`; this allows a real package installation with one shared
engine and Marked instance. These temporary vendor paths do not enter the
project manifest or lockfile. The source project's existing Markdown link is
preserved, and its pre-existing `node_modules` is not replaced.

Peer resolution is now enabled (`legacy-peer-deps=false`). This resolves the
conflicting parse5 and optional chokidar placements that legacy installation
had hidden. The final installed tree passes `npm ls --all` with zero problems.

The pinned Markdown dependency brought DOMPurify 3.4.17. A targeted app
override installs DOMPurify 3.5.2, outside both reported affected ranges,
without editing the Markdown repository. The hardened tree contains one
sanitizer version. The remaining audit has 30 development entries (22 moderate,
8 high); its automatic proposals reduce versions of Jest, jsdom's Jest
environment, HTML Webpack Plugin and replace-in-file outside the current
declared ranges. Those proposals are not applied. The full reports remain in
`test-results/dependency-update/npm-audit-hardened.out` and
`npm-ls-hardened.out`.

## Earlier verification after dependency refresh

The definitive sources were copied back into the disposable app after the
update script's synchronization. The app's runtime sources, build configuration
and tests match the delivered files; only the documented dependency and browser
validation settings differ. One tracked helper declaration was regenerated by
the TypeScript 7 CLI, retaining its existing `void` function contract.

| Check                                                    | Final result                                                                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `test:checks`                                            | Types, documentation, coverage, 67 Jest tests, 23 infrastructure tests and 16 legacy Markdown tests passed          |
| `test:examples:run`                                      | 488 templates; 1,464 successful locale executions; 1,023 result checks; 75 native plot requests; 327 Markdown loads |
| `build:script`, `lint`                                   | Passed                                                                                                              |
| `build:test-browser`                                     | Standalone Markdown, native-compiler Worker and production app builds all passed                                    |
| `verify:hdl:assets:built`, `verify:runtime:distribution` | Passed; all installed core identities and three build fingerprints match                                            |
| Relevant browser suites                                  | 47 tests passed, including 34 runtime/Worker/image-policy cases and 13 full-app prompt/Plotly cases                 |
| New dependency APIs                                      | Jimp PNG/SVG-to-ICO, i18n in all three locales and 12 Sass entry points passed                                      |
| Formatting and source consistency                        | Changed supported source files pass Prettier; delivered runtime/build/test sources match the tested fixture         |

The full local records are in `test-results/dependency-update/validation/`,
with API and compiler provenance in the parent directory. Validation used Node
26.12.1, the classic TypeScript 6.0.3 API and the native TypeScript 7.1.2
CLI/API. The existing Webpack bundle-size warnings remain.

At this earlier checkpoint, Playwright was updated to 1.66.1. Its expected
Chromium revision 1260 could not be downloaded: the official installer
exhausted five attempts with connection resets and DNS errors. The browser
suites therefore used the same updated driver with the existing local Chrome
159.0.8154.6 (revision 1255), through a config present only in the ignored
fixture. No package was downgraded and no user browser cache was changed.
Firefox and WebKit had not run at that checkpoint. The later complete
validation installed the official Chromium, Firefox and WebKit revisions and
ran the full matrix; see the final-validation report linked above.

## Shared resources and publication

`install:all`, `update` and `clone:copy:clean:repository` can clone and
overwrite shared resources. Run them in a disposable copy when updating
dependencies; they are not read-only migration checks. A replay of the current
copy manifest against `../mathjslab-github` passed in an isolated fixture: 100
shared resources were checked and 11 app-owned files stayed intact. Differences
were line endings and the intentional Markdown formatting override. After
adopting the new compiler, the local copy manifest excludes
`tsconfig.webapp.json` so a future sync cannot restore `baseUrl`. The revised
replay preserves 13 app-owned files and copies 99 selected resources.

The follow-up propagated that selection change to both
`input/resource/mathjslab-app/copy.repo.config.json` and
`resource/mathjslab-app/copy.repo.config.json` in the local `mathjslab-github`
repository. Its shared `types/tsconfig.webapp.json` also omits `baseUrl`. The
organization checkout started clean on `main`, HEAD
`bc8f9c15219f9ceb1225dba8c7efe159ee8ec6f7`, with empty staging. Only those
three organization files were changed. The app verifier now requires exact
equality of all three manifests and no longer accepts the temporary exclusion
from the organization manifest. Staging, commits and publication are unchanged;
these are local working-tree changes.

The follow-up validation passed the real clean/copy replay (13 protected app
files, 99 copied resources), all four application-boundary tests, and a shared
configuration compilation probe using both TypeScript 6.0.3 and 7.1.2. A
negative fixture that reintroduces the old manifest mapping is rejected by the
strict verifier. Documentation links, formatting and both repository diffs were
checked; both Git index files and HEADs remain unchanged. Local evidence is
retained under `test-results/ts7-organization-sync-1qSkO6/` and
`report/organization-sync-q1jcTe/`.

The original handoff required engine publication, coordinated Markdown
publication, a clean public app installation and a repeated application gate.
Those steps are now complete, as recorded in the
[current candidate validation](application/release-validation-1.26.0.md). The
app's GitHub publication is authorized after final diff review; organization
source integration and site deployment retain their separate workflows in the
[release handoff](application/release-preparation-1.26.0.md).
