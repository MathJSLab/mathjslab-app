# Release notes

All notable changes to this project will be documented in this file. This
project adheres to [Semantic Versioning](http://semver.org/).

## Unreleased

## 1.26.0

- Pin the validated Node 26.12.1/npm 12.2.0 toolchain in GitHub Actions,
  CircleCI and Netlify. Require npm 12.2.0+ and Node 24.15+ in the 24.x line or
  Node 26+; older npm override matching rejects the corrected development lock.
  Preserve the resolved dependency graph and integrity values.

- Resolve development audit findings in file matching, Jest HTML parsing and
  Webpack error formatting with scoped dependency overrides and positive
  compatibility regressions. Keep the production dependency graph unchanged.

- Prepare the application for MathJSLab 3.0.0 canonical column-major storage.
  Cover matrix/cell presentation, session and Worker execution, and the app's
  Plotly boundary on both numeric backends. Document isolated validation of the
  preserved candidate and the coordinated public dependency handoff.
- Refresh all project dependency ranges through the existing update script,
  including the previously excluded Node typings and Chalk. Require Node 22.18+
  in the 22.x line to match webpack-cli 8.

- Use the native TypeScript 7 compiler for ts-loader 10 while keeping the
  TypeScript 6 API for Jest and lint. Enable peer resolution and override the
  Markdown sanitizer pin with DOMPurify 3.5.2.

- Remove the Mermaid 12 D3 workaround when consuming the published Markdown
  distribution's Mermaid Max 13 renderer. Keep the real chapter tooltip
  regression across the browser matrix.

- Select the Terser backend explicitly for app, standalone Markdown and Worker
  builds. Webpack 5.114.4's native minifier corrupts ELK syntax, ABC font
  assignments and Verovio initialization in these distributions.

- Add a read-only publication configuration check and exclude local validation
  evidence and private vendor snapshots from npm packaging.

- Resolve browser DOMPurify imports consistently from Markdown's direct
  dependency, including HTML-labels imports originating in a linked renderer.
  Keep the public ESM entry and the existing sanitizer version floor.

## 1.25.0

- Update to mathjslab-markdown 0.11.0, which adds Vega JSON fences, standalone
  SVG exports for supported diagrams and charts, and browser PNG conversion for
  supported SVG exports.
- Add localized catalogue entries for the new Vega and Vega-Lite recipes.
- Refresh Marked to 18.2.0, Plotly.js to 4.3.0, and build and test
  dependencies. Update the dependency lockfile.

## 1.24.0

- Make the prompt timeout preservation check deterministic: wait for completed
  prefix effects before advancing a controlled clock to the execution deadline.

- Preserve D3 transition registration in optimized app and standalone Markdown
  bundles after dependency updates. Cover Mermaid tooltip hover/leave so
  chapter navigation cannot accumulate `transition is not a function` errors.

- Consume the published mathjslab 2.10.0 and mathjslab-markdown 0.10.0
  distributions, with matching core/runtime/Worker fingerprints and one core
  identity per realm. Refresh the remaining application dependencies.
- Remove the unused import-rule plugin whose peer range excludes ESLint 10,
  retain current ESLint, and enforce the upstream netlistsvg JSON5/yargs fixes
  at the application root. Declare the Markdown toolchain Node/npm
  requirements.
- Recover terminal prompt state after presentation failures and reset errors.
  Generate stable component exports so candidate validation does not change
  tracked source timestamps. Expand runtime lifecycle and release
  documentation. Declare JSON import attributes for current ESM tooling and
  wait for settled reference navigation geometry in browser checks.

- Keep RuntimeSession prompt commands sequential after organization updates.
  Own batch scheduling and shadow-tree plot cleanup in the application, and
  mirror Promise-aware prompt evaluation into the organization component. Cover
  startup execution against the published core/Markdown packages in all three
  locales.

- Recover editor commands directly from corrected parser source ranges,
  preserving literal formatting, LF/CRLF and semicolon output suppression.
  Remove reparsing and Unparse reconstruction from command recovery.

- Restore left-aligned prompt input/result presentation, showing a computed
  result only when it differs from the input. Remove numeric selectors and
  initial host numeric preferences; users configure arithmetic through
  `configure`, preserving workspace. Correct prompt session translations.
- Await asynchronous example loading before returning keyboard focus, keep the
  fixed example menu stationary during its own scrolling, and expose the
  installed Markdown catalogue through the development server. Forward dev
  server arguments through the nested npm script.
- Add non-corrective candidate validation and installed distribution checks;
  keep browser readiness budgets separate from application execution timeouts.

- Execute prompts with RuntimeSession, awaited host pause/load effects,
  cancellation, timeout diagnostics and independent Markdown session lifetimes.
  Keep user numeric configuration within each prompt/document session.

- Dispose prompt and batch plot resources across shadow component removal and
  reset. Resolve linked core/runtime imports to one distribution, fingerprint
  build inputs and give production Worker chunks content hashes.

- Use backend-neutral arithmetic for external summation/productory and add
  native polynomial, sampled integration and reproducible RNG examples.

- Check Git index locks before maintenance starts and before publication,
  stopping with recovery instructions without removing locks automatically.

- Load Worker fixture dependencies statically so navigation waits for its
  module graph before component readiness checks; cover delayed entry delivery
  and report module initialization errors explicitly.

- Pin GitHub browser compatibility jobs to Ubuntu 24.04, use locked npm
  dependencies and split engines into independent jobs with bounded
  installation and test steps, zero retries and separate diagnostic artifacts.

## 1.23.0

- Remove delayed startup scrolling that could move controls during a click;
  wait for shell initialization and completed example downloads in catalogue
  browser checks before asserting panel activation and menu closure. Isolate
  catalogue tests from unrelated live services and use DOM readiness rather
  than waiting for external badge images.

- Prepare localized assets and generated application JSON before compiling the
  browser observation Worker, including builds started from a clean workspace.

- Keep final dependency cleanup app-owned so organization clean:copy cannot
  remove its executable before clean:all finishes; cover the failure with an
  isolated cleanup regression.

- Consume mathjslab-markdown 0.9.2 and its public entry points directly; remove
  local delegation modules, obsolete executors, unused source files and
  redundant type declarations while preserving standalone browser URLs.
- Keep the configured application Markdown facade and production Worker;
  capture plots through the mathjslab kernel callback and limit PlotEngine to
  rendering, resizing and disposal.
- Remove redundant runtime and development dependencies and refresh the
  lockfile. Retain explicit AJV 8 for compatible Webpack schema validation
  under the repository's legacy peer-dependency installation policy.
- Protect application-owned integration, build and lint files from shared
  organization synchronization; add an isolated clean/copy replay verifier and
  infrastructure checks for package boundaries and installed validators.
- Expand do:all to clean, update dependencies, install browser binaries,
  format, lint, build, run standard checks and all localized examples, verify
  deployed HDL assets, run Chromium/Firefox/WebKit and measure chunks before
  staging, committing and pushing. Stop on failure and support dry-run.
- Audit Markdown launcher coverage against the installed package during
  standard tests. Preserve all 107 Markdown entries per locale and the
  Portuguese Digital Electronics contents in all three interface languages; add
  real-menu browser coverage and synchronize download assertions.
- Remove historical release documents and obsolete development notes; refresh
  architecture, integration, HDL and maintenance guides and provide equivalent
  English, Spanish and Portuguese project overviews.

## 1.22.1

- Update mathjslab-markdown to 0.9.1, enabling localized, independently
  numbered note blocks with inline titles and document-scoped references.
- Consume the expanded Digital Electronics drafts while preserving explicit
  execution authorization and the mathjslab 2.9.0 kernel.

## 1.22.0

- Update mathjslab-markdown to 0.9.0, enabling inline Markdown, mathematics and
  cross-references in structured block titles, plus opt-in full-width tables
  through the existing educational preset.
- Preserve explicit execution authorization, client-side HDL assets and the
  installed mathjslab 2.9.0 kernel.

## 1.21.3

- Update mathjslab-markdown to 0.8.4, enabling localized warning teaching
  blocks and their independently numbered cross-references through the existing
  preset.
- Verify warning rendering, references and literal code examples in the app's
  three locales, preserving execution authorization and pinned HDL assets.

## 1.21.2

- Update mathjslab-markdown to 0.8.3, including its complete example catalogue
  and the corrected Digital Electronics figure and exercise identifiers.
- Validate the real shared Portuguese chapter through all three localized
  menus, including numbered references, settled navigation and document
  isolation.
- Use the installed package's real examples in browser regressions, so CI can
  run them without a sibling development checkout.
- Synchronize menu browser assertions with application readiness and completed
  example downloads before checking menu closure and rendered output.

## 1.21.1

- Update mathjslab-markdown to 0.8.2, settling document layout before fragment
  scrolling and retaining accurate active-outline geometry and reduced motion.
- Restore molecular rendering when OffscreenCanvas is absent or unusable, using
  the package's pinned private runtime and native HTML WebGL path. Deploy its
  license with both browser distributions.
- Assert heading visibility after smooth scrolling settles, preventing
  transient intersections from masking the WebKit navigation regression.
- Verify decoded, successfully downloaded cross-origin images without CORS
  fetches; distinguish Firefox's cancelled intermediate image requests from
  failures of the displayed resources.
- Allow the lifecycle browser fixture up to 30 seconds to initialize its module
  before checking extension isolation and resource disposal.

## 1.21.0

- Update mathjslab-markdown to 0.8.0, enabling explicit heading anchors and
  localized section references through the existing educational preset.
  Preserve manual section numbering and document-local navigation.
- Verify heading labels, references and strict escaping in the application
  integration, alongside the browser-only HDL regression.

## 1.20.1

- Update mathjslab-markdown to 0.7.2, prioritizing HDL schematics and waveforms
  with localized execution status and collapsible compiler logs. Display and
  export normalized logs without terminal escape sequences.
- Extend the integrated synthesis browser checks to verify collapsed details,
  result ordering, expansion and normalized TXT/JSON exports.

## 1.20.0

- Accept checkout-native LF and CRLF in ESLint's Prettier integration and
  validate both variants of the browser scripts, avoiding Linux-only test
  failures.
- Validate the locked checkout in CircleCI without replacing project files from
  the organization repository. Preserve the app-owned ESLint, Eleventy and
  synchronization manifest during shared-file refreshes and cleanup.
- Keep the runtime examples catalogue out of Eleventy's local data cascade.
  Only explicit .11tydata files provide local build data, preventing the
  multilingual templates from exhausting the 2 GiB CI heap.
- Consume the published mathjslab-markdown 0.7.1 registry distribution, verify
  its locked installation and complete HDL assets, and add translated launchers
  for HDL, netlist schematics, VCD recordings, register maps and logic
  expressions. Cover all 105 teaching notes and the localized index in each
  language, plus the shared Digital Electronics contents: 107 Markdown
  launchers and 486 example templates in total.
- Group the new electronics lessons into HDL, netlist and VCD subdirectories,
  preserving localized raw GitHub URLs and existing example ordering.
- Integrate the new renderers through the complete educational preset and
  validate VHDL, Verilog and SystemVerilog highlighting in the app facade.
- Resolve netlistsvg's own ELK dependency to its browser bundle in application
  and standalone builds, avoiding Node worker dependencies. Deploy both
  renderer and layout-engine licenses with the runtime assets.
- Disable sax's unused optional Node stream entry in both browser builds;
  retain its synchronous parser without introducing a stream polyfill.
- Add the browser-only HDL executor compatibility entry and its declarations to
  the standalone distribution, without exposing native Node backends.
- Authorize browser HDL batch and interactive executors in trusted application
  code in both development and production. Compile/simulate Verilog with Icarus
  Wasm and synthesize with YoWASP in module Workers, without an HDL service,
  credentials, sessionStorage or an environment guard.
- Copy every HDL runtime asset byte for byte in both Webpack pipelines, retain
  hashes/licenses and resolve HDL URLs relative to the bundle's public path.
- Enable VHDL-2008 synthesis through GHDL Wasm/YoWASP and real simulation and
  interactive replay through NVC Wasm, preserving host authorization,
  scheduling and disposal. Copy the complete 32-file HDL distribution,
  including nvc/. The packaged library/digital-port profile does not imply
  complete language compatibility. The published package records scoped
  compiler reproduction and complete corresponding Icarus sources, replacing
  the historical local compiler snapshots; this app does not independently
  rebuild the toolchains.
- Add the Portuguese Digital Electronics contents to all three menu locales,
  retaining Portuguese content and relative navigation to available chapters.
- Validate the real app's lessons, controls, downloads and Worker lifecycle in
  browsers, recording network requests and Wasm MIME on static hosting.

## 1.18.0

- Add digital communication bus and electrical circuit Markdown launchers in
  English, Spanish and Portuguese under the electronics category, using the
  corresponding raw GitHub lesson URL for the selected language.
- Cover all 85 teaching notes and the localized index from mathjslab-markdown
  0.5.4: 86 Markdown launchers and 465 application example templates in total.
  Update the catalogue and integration guides with the current coverage.
- Adopt the published mathjslab-markdown ^0.5.4 dependency and refreshed
  registry lockfile.
- Make browser public API checks tolerate additional extension registrations.
  Keep combined extension audits running when 3D rendering is unavailable, and
  attach initial diagnostics before checking for rendering errors.

## 1.17.0

- Use the published mathjslab-markdown ^0.5.3 dependency and its registry
  lockfile entry, replacing the temporary local validation dependency.
- Add the mathematics and physics of music lesson in English, Spanish and
  Portuguese. Cover all 83 teaching notes and the localized index: 84 Markdown
  launchers and 463 example templates in total.
- Verify catalogue completeness, translated titles and launcher metadata
  against the canonical example collections, and exercise the new music menu
  entry in all three application languages.
- Restrict inline presentation to renderers that explicitly support it, keeping
  timing diagrams, charts, circuits, scores and interactive viewports in block
  layout. Preserve native dimensions when only display is configured.
- Retain readable SMILES block and inline scales and the responsive molecular
  viewport defaults introduced in Markdown 0.5.1. Preserve native defaults for
  other renderers and keep explicit width and height controls proportional.
- Restore the same native scale for both diagrams in the translated temporal
  lessons in the canonical Markdown package.
- Add a real-browser Shadow DOM regression for diagram proportions, block-only
  renderers, readable chemistry, true inline SMILES and narrow containers.
- Extend the legacy facade test DOM with independent style declarations so
  presentation-aware rendering is exercised by the compatibility suite.

- Register the complete educational Markdown preset in the application,
  including didactic blocks, cross-references, citations, WaveDrom, geometry
  and TikZ.
- Emit the TikZ worker and deploy its TeX and font assets in both application
  and standalone Markdown builds. Test translated didactic notes through the
  application facade.

- Audit the catalogue against mathjslab-markdown 0.5.3: retain complete
  coverage of all 83 translated teaching notes and the localized index, with no
  missing or obsolete launchers. Synchronize captions, descriptions and
  template comments with the current lesson indexes in all three languages.
- Preserve localized raw GitHub URLs so updated lesson bodies are loaded from
  the package repository without duplicating Markdown content in the app.
  Update the Portuguese browser navigation assertion for the current title.
- Remove historical log files from the repository root, direct Chromium
  diagnostics to report/chromium-debug.log and document report/ as the
  destination for captured command output.

## 1.16.0

- Add 32 Markdown example templates in English, Spanish and Portuguese,
  covering all 82 teaching notes and the localized index from
  mathjslab-markdown 0.4.0. Expand the application catalogue to 462 templates,
  including 83 Markdown launchers using localized raw GitHub URLs.
- Add Markdown categories for electronics and timing diagrams, teaching blocks
  and exercises, and citations and bibliography. Expand the existing
  mathematics, science, chemistry, music, computing and geography categories.
- Include launchers for notes featuring citations, TikZ/CircuiTikZ, interactive
  geometry, WaveDrom, didactic blocks and cross-references; document their host
  extension and capability requirements.
- Update the example catalogue documentation with the new totals and categories
  while preserving existing templates and the initial example.
- Update mathjslab-markdown to ^0.4.0, Eleventy to ^3.1.7, ts-jest to ^29.4.15
  and webpack to ^5.112.0, and refresh the dependency lockfile.

## 1.15.0

- Add recursive example directories and subdirectories, with localized menus,
  keyboard navigation, focus management, empty states and loading errors. Keep
  menus within the viewport without horizontal scrolling and preserve editor
  content when browsing folders or changing language.
- Expand the catalogue to 430 Nunjucks templates in English, Spanish and
  Portuguese: reorganize the original 39 examples, add 340 numerical and
  programming exercises, and provide 51 Markdown document launchers. Include
  reference URLs for adapted examples and retain Bhaskara as the initial
  example.
- Add a Markdown category covering the package's 50 teaching notes and
  localized lesson index, using raw GitHub URLs in the selected language.
- Validate the recursive manifest, paths and required files before asset
  cleanup; generate localized and legacy paths and select the same first
  example in the build and application.
- Fix Markdown URL output being overwritten by the evaluator's success state,
  preserving the document panel background after evaluation. Apply document
  styling to Markdown batch output and correct the returned URL AST node.
- Adopt mathjslab-markdown ^0.3.2, Mermaid ^12.2.0, Playwright 1.64.1 and
  eslint-plugin-prettier ^5.5.7. Configure the package's map provider selector
  with OpenStreetMap as the application default.
- Preserve inline package styles for Shadow DOM when using locally linked
  packages and add a helper to synchronize matching local Markdown builds.
- Consolidate application documentation in English, remove obsolete guides and
  delegate reusable Markdown engine documentation to mathjslab-markdown.
  Announce the expanded example catalogue in all three project READMEs.
- Remove the unused standalone Markdown example page and consolidate test
  infrastructure around the installed packages and a shared browser server.
  Store generated test artifacts under test/result/.
- Add recursive catalogue, localized execution, asset safety, documentation
  link and browser regression checks; include application builds and type
  checks in the test and CI workflows.

## 1.14.0

- Refresh supporting dependencies, including DOMPurify 3.4.17, Marked 18.1.1,
  Vega-Lite 6.5.0 and TypeScript ESLint 8.71.2.

- Adopt published mathjslab ^2.9.0 and mathjslab-markdown ^0.2.0.
- Integrate Markdown statement suppression, diagnostic codes and resource
  cleanup from the reusable package.
- Expose the core 2.9 statistical selectors, weighted variance/standard
  deviation and paired mean outputs through the existing interpreter and Worker
  adapters.
- Retain native plotting, session-scoped callbacks and the public runtime
  integration; update the runtime compatibility guide.

## 1.13.0

- Adopt mathjslab 2.8.1 and mathjslab-markdown 0.1.1 through public package
  dependencies, delegating reusable Markdown entry points to the extracted
  engine.
- Use session-owned native plot preparation and serializable core plot outputs,
  with lazy Plotly rendering and exception-safe capture/context cleanup.
- Bind summation and productory to the active session and restore their scopes
  after failures. Correct optional-domain histogram integration.
- Integrate real browser Worker regressions for retained control flow, calls,
  argument binding, native destinations, matrix/cell literals and returned
  receivers, including cancellation, failure recovery and session isolation.
- Include production artifacts and declarations in the application tarball;
  exclude the browser-only probe Worker and development artifacts.
- Consolidate Markdown integration, lifecycle, resource and security guides,
  and document resumable runtime support and remaining synchronous boundaries.

## 1.12.0

- Consolidated the App-independent Markdown entry points, extension catalog,
  manifests, and security-aware engine presets, with a versioned public API
  contract and standalone integration documentation.
- Decoupled MathJSLab Worker output from the App's `PlotEngine`; hosts now
  inject the Worker factory and rich-output renderer, while the App keeps its
  adapter in the compatibility facade.
- Fixed structured-clone handling for Worker effect requests and improved
  document outline responsiveness and section tracking after navigation.
- Added transitive App-boundary checks, exact public export and extension
  catalog tests, lazy-chunk browser assertions, and expanded lifecycle,
  security, and Worker coverage.
- Updated dependencies, including `mathjslab` 2.7.0, Marked 18.1.0, Plotly.js
  4.1.2, TypeScript ESLint 8.71.1, and intl-messageformat 12.1.3.

## 1.11.0

- Hardened Markdown document lifecycle handling so updates and navigation
  supersede stale work, aborted renders can be retried, and disposal remains
  idempotent across shared engines and reconnecting `<markdown-document>`
  elements.
- Improved cancellation and cleanup for render queues, observers, listeners,
  resource URLs, extension-owned resources, and MathJSLab Worker sessions.
- Added reusable Markdown engine presets, an opt-in extension catalog, and
  structured diagnostics surfaced through the public API and document events.
- Strengthened document resource and security policies, including safer remote
  resource handling and diagnostic reporting; policy-approved cross-origin
  images now load in the browser without a CORS-dependent fetch.
- Expanded Markdown lifecycle, security, public API, and Worker coverage in
  Jest and Playwright, and documented the public API, integration, and audit
  policies.
- Updated build, lint, and Markdown dependencies, including Mermaid 12.1.0,
  Viz.js 3.31.0, ESLint 10.12.0, TypeScript ESLint 8.71.0, and Sass 1.105.1.

## 1.10.2

- Replaced the unavailable `@types/node` 24.19.0 release with the
  registry-verified 24.10.1 release so clean Netlify installations succeed.

## 1.10.1

- Fixed Netlify dependency installation by pinning `@types/node` to the
  published Node.js 24 type definitions, matching the Node 24 deployment
  runtime.
- Added an npm-check-updates policy that preserves the supported Node.js type
  major during routine dependency updates.

## 1.10.0

- Added the reusable public Markdown engine and `<markdown-document>`
  component, with document navigation, safe absolute-link handling, MathJax,
  syntax highlighting, GFM, diagrams, maps, music notation, molecules, 3D
  models, Vega-Lite, and other opt-in educational extensions.
- Integrated executable MathJSLab Markdown blocks with the public asynchronous
  `mathjslab` runtime, isolated Worker sessions, cancellation, timeout
  recovery, mediated resources, and serializable plot output rendered on the
  main thread.
- Deferred Plotly loading to main-thread rendering and made plot value
  recognition safe across the distinct core and runtime bundles used by Worker
  sessions.
- Expanded `help` so user-defined functions can render their leading source
  comments and links navigate correctly inside Markdown documents or open
  absolute destinations in a separate browser tab.
- Added compatibility, legacy, and browser coverage for the Markdown engine and
  component, together with representative extension documents and examples.
- Updated dependencies to `mathjslab` 2.6.1 and the current shared organization
  resources.

## 1.9.4

- Dependencies Updated (`mathjslab` 2.5.4).

## 1.9.3

- Improved dark-mode contrast for gray controls and the shared appearance and
  language icons when they are displayed on green panels.
- Decoupled language menu label colors from calculator-specific control tokens,
  giving App and Calc consistent text colors while exposing component-level
  override variables.
- Reused a dedicated `openMathJSLabFile` helper for toolbar and no-argument
  `open()` actions, and deferred command-output setup until the URL-opening
  branch needs it.
- Updated Sass to 1.104.1.

## 1.9.2

- Added three command workspace modes: batch editor with interactive prompts,
  prompts only, and batch editor with consolidated batch output.
- Integrated the reusable `batch-output` component with optional command echo,
  vertically expanding results, horizontal overflow handling, and responsive
  Plotly containers.
- Introduced presentation-neutral command output targets so MathML, Markdown,
  plots, diagnostics, and other rich output can be rendered in prompts or the
  batch output panel.
- Improved batch execution status so parsing failures and individual command
  failures produce an aggregate completed-with-errors state while subsequent
  commands continue to run.
- Simplified application startup around statically imported Web Components and
  aligned the strict TypeScript configuration with the other web applications.
- Adopted the shared Eleventy and ESLint entry points, PWA manifest, endpoint,
  JSON-LD, robots, sitemap, SCSS declaration, and `tsconfig.webapp.json`
  resources provided by the organization repository.
- Removed persisted language and appearance settings so startup follows browser
  preferences, and replaced the responsive language text control with the
  shared icon-only language and appearance controls using green and white SVG
  variants.
- Moved `PlotEngine`, its output registry, and the `summation` and `productory`
  implementations to shared organization sources while retaining the App-only
  file, Markdown, load, and help integrations.
- Updated dependencies, including `mathjslab` 2.5.3, Plotly 4.1.0, Mermaid 12,
  and the current build and lint tooling.

## 1.9.1

- Dependencies Updated (`mathjslab` 2.5.2).

## 1.9.0

- The app localization structure now follows the same project pattern used by
  `mathjslab-calc` and `mathjslab-batch`, with per-locale i18n data files in
  `data/`, shared Nunjucks page templates, and generated localized endpoints.
- Webpack now emits root, English, Spanish, and Portuguese HTML entry pages
  from Eleventy-generated templates, and the runtime i18n service shares the
  same locale catalog with Eleventy while keeping help, examples, README files,
  and interpreter aliases resolved for the active locale.
- The former app-specific command shell, prompt set, and `batch-panel`
  implementation files have been removed after the shell was rebuilt around
  reusable Web Components.
- Prompt input now uses the shared `command-prompt` Web Component with syntax
  highlighting, responsive MathML output sizing, horizontal overflow handling
  for wide MathML, preserved prompt result states, and the original evaluation,
  history, keyboard navigation, insertion, deletion, and refresh behavior.
- Prompt history now uses the shared `command-prompt-list` Web Component,
  providing the same prompt list behavior used by the calculator project.
- The shared `batch-code-editor` is now used in the application workspace, with
  aligned line numbering, focus styling, syntax highlighting, and a reusable
  control bar containing Run, Clear output, Restore example, and localized
  execution status actions.
- The reusable `control-bar`, `language-switcher`, `appearance-mode`, and
  `application-wrapper` Web Components have been integrated into the app shell
  and registered for reuse from the organization repository.
- The app now uses shared button and panel SCSS templates for a unified visual
  identity across green and gray buttons, command prompts, fixed panels,
  collapsible panels, batch editors, shadows, borders, spacing, and responsive
  prompt gaps.
- `collapsible-content-panel` and `fixed-scroll-panel` styles now follow the
  same shared surface, border, spacing, radius, and dark-mode conventions as
  the generalized Web Components, and are available from the organization
  repository.
- The responsive language switcher and appearance mode button now use shared
  SVG assets, and the appearance mode integration keeps application logos and
  favicons synchronized with light and dark themes.
- The top-right page controls now use a vertical green `control-bar`, while the
  workspace batch controls use a horizontal `control-bar` without a green
  panel.
- The app now includes technical SEO support for `app.mathjslab.com`, including
  localized canonical and Open Graph URLs, JSON-LD page/application metadata,
  localized `hreflang` alternates, a generated `robots.txt`, and a generated
  multilingual sitemap with file-based `lastmod` values.
- Generated assets now include the localized endpoints, SEO metadata, shared
  Web Component templates, and the updated root, English, Spanish, and
  Portuguese app pages.

## 1.8.6

- Dependecies updated (`mathjslab` 2.5.1).

## 1.8.5

- Dependecies updated (`mathjslab` 2.5.0).

## 1.8.4

- Dependecies updated (`mathjslab` 2.4.0).

## 1.8.3

- The application localization layer has been standardized around an
  `intl-messageformat`-based i18n singleton while preserving the existing
  `appEngine.setLanguage()` and component `setLanguage()` APIs.
- Static page text, language selection, localized README loading, theme labels,
  help messages, example captions, and example tooltips now read from the
  shared i18n state.
- Language changes now update interpreter aliases in the existing interpreter
  context without re-evaluating prompts, recreating the workspace, reloading
  the selected example, or replacing user-edited textarea content.
- Source comments and JSDoc have been reviewed for app-owned files touched by
  the localization release.

## 1.8.2

- Dependecies updated (`mathjslab` 2.3.0).

## 1.8.1

- Dependecies updated (`mathjslab` 2.2.1).
- English help files have been added for `char`, `deal`, `double`, `isfinite`,
  `isfloat`, `isinf`, `isinteger`, `isnan`, `subsasgn`, `subsref`, and
  `substruct`.
- Spanish and Portuguese translations have been added for the new help files,
  and the localized help indexes now link to them.

## 1.8.0

- The external `plot`, `plot3`, and `surf` functions now translate
  MATLAB/Octave-style numeric arguments, line formats, and basic property pairs
  into Plotly traces instead of rendering placeholder charts.
- Localized examples now demonstrate `plot`, `plot3`, and `surf` with the point
  series, 3D spiral, and sinusoidal surface that previously existed as
  hard-coded placeholder charts.
- The plotting examples have been reordered so point plots, histograms,
  function plots, sampled sine waves, and 3D plots appear together.
- The `help` command now reports a missing topic when a help file cannot be
  found instead of rendering the application's HTML fallback as help content.
- Prompt navigation no longer advances `promptIndex` before the current prompt
  finishes evaluating, keeping asynchronous command output attached to the
  prompt that produced it.
- Changing the application language now updates example button captions and
  tooltips without reloading the current example, preserving user edits in the
  textarea and prompts.
- The asset build now copies root `help/*.md` navigation files alongside the
  localized help directories.

## 1.7.11

- The examples catalog now includes localized programming-oriented examples for
  function definitions, multiple return values, anonymous functions,
  `if`/`elseif` branching, `for` loops, `while` loops, command selection,
  `try`/`catch` error handling, structures, and `classdef` class definitions.
- A localized `switch`/`case` example has been added to demonstrate command
  selection with MATLAB/Octave-style control flow.
- A localized object-oriented programming example has been added to demonstrate
  class inheritance with `vehicle`, `car`, and `truck` classes.
- Source comments and JSDoc have been reviewed, translated to English where
  needed, and expanded for shared application and Web Component helpers.
- The `help/` directory now includes localized GitHub navigation indexes that
  link to all English, Spanish, and Portuguese help files.

## 1.7.10

- The `help/**/addlistener.md`, `help/**/assignin.md`, `help/**/builtin.md`,
  `help/**/cat.md`, `help/**/class.md`, `help/**/cond.md`,
  `help/**/dbstack.md`, `help/**/enumeration.md`, `help/**/error.md`,
  `help/**/eval.md`, `help/**/evalin.md`, `help/**/events.md`,
  `help/**/exist.md`, `help/**/feval.md`, `help/**/fieldnames.md`,
  `help/**/find.md`, `help/**/func2str.md`, `help/**/functions.md`,
  `help/**/inputname.md`, `help/**/isa.md`, `help/**/ischar.md`,
  `help/**/isclass.md`, `help/**/isequal.md`, `help/**/isfield.md`,
  `help/**/islogical.md`, `help/**/ismethod.md`, `help/**/isnumeric.md`,
  `help/**/isobject.md`, `help/**/isprop.md`, `help/**/isreal.md`,
  `help/**/isvalid.md`, `help/**/lasterror.md`, `help/**/lastwarn.md`,
  `help/**/localfunctions.md`, `help/**/metaclass.md`, `help/**/methods.md`,
  `help/**/mfilename.md`, `help/**/nargin.md`, `help/**/narginchk.md`,
  `help/**/nargout.md`, `help/**/nargoutchk.md`, `help/**/notify.md`,
  `help/**/properties.md`, `help/**/rank.md`, `help/**/repmat.md`,
  `help/**/rethrow.md`, `help/**/run.md`, `help/**/sort.md`,
  `help/**/source.md`, `help/**/str2func.md`, `help/**/superclasses.md`,
  `help/**/warning.md`, and `help/**/which.md` files have been created in
  English, Portuguese, and Spanish, with MATLAB and Octave references.
- The command shell variable list has been updated to render function handle
  parameters with the interpreter unparser instead of reading the parameter
  `id` directly, keeping the application compatible with the latest `mathjslab`
  function handle node types.
- The examples panel now supports optional localized example records. Example
  buttons update their captions and description tooltips when the application
  language changes, and the currently selected localized example is reloaded
  from `example/{en,es,pt}/`.
- The old internal engine test files in `example/*.m` have been removed from
  the application examples. The examples catalog now contains localized
  user-facing Nunjucks templates demonstrating common MathJSLab workflows:
  quadratic equations, compound interest, matrix operations, linear systems,
  descriptive statistics, plotting, random simulation, sampled functions,
  logarithmic scales, matrix sums, reshaping, Euclidean distances, temperature
  conversion, population growth, coordinate grids, inventory summaries,
  histograms, unit circles, polynomial evaluation, data normalization, moving
  averages, projectile motion, vector angles, complex numbers, and numeric
  image grids.
- The asset build now removes stale generated `.m` files from `dist/example`
  when they are no longer present in `example/example.json`.

## 1.7.9

- Dependecies updated (`mathjslab` 2.1.2).

## 1.7.8

- Dependecies updated (`mathjslab` 2.1.1).

## 1.7.7

- Dependecies updated (`mathjslab` 2.0.0).

## 1.7.6

- The `formatErrorForHTML.ts` file with a helper for format error messages in
  HTML has been created.
- Dependecies updated (`mathjslab` 1.9.2).

## 1.7.5

- Bug fix and build stabilization: resolved multiple compilation errors after
  dependency upgrades by aligning the TypeScript and Webpack configurations.
  Updated `tsconfig.json` to include proper `lib` definitions (`ES2022`, `DOM`,
  `DOM.Iterable`), switched module output to `ESNext` to match the ESM setup,
  and explicitly enabled `node` and `wicg-file-system-access` type definitions.
  Added a global module declaration for SCSS files to support side-effect
  imports, and ensured compatibility with modern Webpack behavior. These
  changes restored a successful build process and improved consistency between
  runtime environments and type checking.

## 1.7.4

- The script `"code:stats"`, which displays detailed statistics in terms of the
  number of lines of code in the project, and `"code:stats:summary"`, which
  stores this information in the `report/code.stats.json` file and executes
  `script/helper/code-stats.ts` to display this information, were added to the
  `package.json` file. However, this was reverted in the web application
  project, as it still has flaws (it doesn't ignore selected files), and after
  being adjusted, it will be configured again.
- Dependecies updated (`mathjslab` 1.9.1).

## 1.7.3

- The `help/**/all.md`, `help/**/any.md`, `help/**/var.md`, `help/**/std.md`
  and `help/**/qr.md` files have been created.
- The `help/**/dot.md` and `help/**/cross.md` files have been updated.
- The contents of the file `example/linear-algebra-help.m` were removed after
  their contents were moved to `example/linear-algebra.m`. It was updated with
  extensive tests for the `det`, `inv`, `qr`, `lu`, `mtimes`, `cross`, and
  `dot` functions.
- The `help/**/configure.md` files have been updated.
- The `example/element-wise.m` file has been created with tests for
  element-wise operations. The contents of the file `example/broadcasting.m`
  have been moved to it.
- The `example/reduce-functions.m` file has been updated with extensive tests
  for functions based on MathJSLab `MultiArray.reduce` function.
- Dependecies updated (`mathjslab` 1.9.0).

## 1.7.2

- The system of downloading raw files from the repository on GitHub has been
  replaced by cloning the repository and copying selected files.
- Dependecies updated (`mathjslab` 1.8.2).

## 1.7.1

- The `.circleci/config.yml` file was created to adjust the CircleCI tests that
  were failing since the 1.6.0 update.
- The `.editorconfig` file has been changed to include formatting configuration
  for YAML files. Formatting options for YAML files have been added to the
  `prettierrc` file. Changes in `.prettierignore` file.
- The `replace-in-file` package was installed as a development dependency and
  the `replace.fix-endnl.json` file was created to format line breaks with CRLF
  before git add.
- The MathJSLab logo in the .md files has been modified to use logo image in
  the website (mathjslab-www repository).

## 1.7.0

- The `webpack.config.ts` file has been changed to include the
  `devServer.liveReload` and `devServer.server.type` options in the
  `webpack-dev-server` configuration.
- The `.gitignore` and `.prettierignore` files have been changed to ignore the
  `report` directory.
- The following modifications were made due to comply this application to be
  published as a Android Application in the
  [Google Play Store](https://play.google.com/) using
  [`capacitor`](https://capacitorjs.com/):
    - The `marked` and `mermaid` packages were installed as regular
      dependencies. The `MathMarkdown` class was renamed to `Markdown` (and its
      `MathMarkdown.ts` file to `Markdown.ts`). The default values for
      including mathematical code to be converted to MathML text are now
      `%...%` (`'inline'`) and `%%...%%` (`'block'`). The MathML encoding was
      implemented in the `renderer.codespan` function of `marked`. Due to
      incompatibilities in the dependencies of the `mermaid` package, the
      `chevrotain` package version 11.0.3 was installed as a development
      dependency and the "overrides" field was configured in the `package.json`
      file so that the `mermaid` dependencies use `chevrotain` version 11.0.3.
    - The `plotly.js-dist-min` package was installed as a regular dependency
      and the `@types/plotly.js-dist-min` package was installed as a
      development dependency. The `PlotEngine.ts` file was modified to use the
      dependencies.
    - The `src/DynamicModule.ts` and `importUMD.ts` files have been deprecated.
      The `DynamicModule.ts` file has been deleted and the `importUMD.ts` file
      has been moved to the `script/helper/` directory of the (MathJSLab
      organization repository)[https://github.com/MathJSLab/.github].

## 1.6.1

- The `rimraf` package has been removed from development dependencies and the
  `shx` package has been added. The scripts in the `package.json` file have
  been changed to use `shx rm -rf` instead of `rimraf`. The `ts-node` package
  has been installed and the `"tsx"` script in the `package.json` file was
  created.
- The `script/helper/prettier-unescape-math.ts` script file was created and
  then moved to the organization repository. The `"postformat"` script in the
  `package.json` was created.

## 1.6.0

- The second release of 2025 (`reia`) has been launch.
- After the changes in MathJSLab version 1.7.3, all references to `window` and
  `global` were changed to `globalThis`.
- Bug fix: Sometimes the `marked` module wouldn't load quickly enough, and the
  application couldn't load and process the `README.md` (or `LEIAME.md`, or
  `LEAME.md`) file at the end of the application body. The `waitFor` function
  was created in the `DynamicModule.ts` file to solve this issue. It was
  included in the `appEngine` object.
- Badges with the number of downloads of `mathjslab` from the npm registry and
  the number of hits on the jsdelivr CDN have been added to `README.md`.
- The `src/includes/miscBibtexEntry.njk` file was created with miscBibtexEntry
  macro. It is used to generate the `mathjslab-[language].bib` files with
  corresponding `mathjslab-[language].bib.njk` Nunjucks templates. The file has
  been moved to the organization repository.
- The `webpack-dev-server` configuration has been improved in the file
  `webpack.config.ts`.
- A global configuration (`"ignores"`) has been added to `eslint.config.cjs`
  configuration file and some definitions of rules and plugins has been grouped
  in a constants.
- Update in help files due to MathJSLab version 1.8 update.
- A setting for formatting `.md` files has been added to the `.prettierrc`
  file.

## 1.5.7

- Target and module changed to ES2022 (`tsconfig.json`).
- All dependencies has been updated, including `mathjslab` (version 1.7.3).

## 1.5.6

- The `lint-staged` package has been removed and the
  `@types/eslint-config-prettier` package has been installed. All dependencies
  have been updated.
- The `.scss` files have been changed to match the latest versions of SASS. The
  occurrences of `map-get` and `map-merge` have been replaced by `map.get` and
  `map.merge`.
- The `src/types/module.scss.d.ts` file has been created and the CSS module
  definition (`*.module.scss`) has been added. The `webpack.config.ts` file has
  been changed to reflect these changes.
- The `data/builddata.json` file has been moved to `eleventy.build.json` and
  references to it in the `eleventy.build.mjs` file have been updated.
- The following scripts in the `package.json`file has been renamed:
    - `"download-resources"` to `"download"`.
    - `"clean:download-resources"` to `"clean:download"`.

## 1.5.5

- The `"type": "module"` field has been added to the `package.json` file and
  the command line option to ignore deprecation warnings when running Eleventy
  (`eleventy.build.mjs`) has been removed.
- All exports have been changed to be named exports and the default exports in
  each module have been enclosed in curly braces.
- The `src/fetchPolyfill.ts` file has been removed. There is no longer any
  polyfill/fallback for the `globalThis.fetch` function.
- The `src/showOpenFilePickerPolyfill.ts` file has been improved: it now uses
  safe fallback when accessing `options.types` and `accept`, adds
  `queryPermission` and `requestPermission` methods to mimic the real API,
  returns an array with all selected files if `options.multiple` is set, and
  uses `Object.entries(type.accept ?? {})` to ensure compatibility.
- All dependencies has been updated, including `mathjslab` (version 1.7.2).

## 1.5.4

- All dependencies has been updated, including `mathjslab` (version 1.7.1).
- The `webpack-bundle-analyzer` plugin has been installed as a development
  dependency. The bundle's build report is saved in the `report/` directory.
  Changes have been made to the `webpack.config.ts` file so that the build is
  configured with the options from the `build.config.json` file. The production
  mode bundle has the option to generate the report with
  `webpack-bundle-analyzer`. The development mode bundle has the option to
  configure the `webpack-dev-server` parameters.
- The CSS style reset (the `src/styles/base/_reset.scss` file) has been
  enhanced to include HTML5 elements and MathML elements. The
  `src/styles/element/_math.scss` file has been created to configure MathML
  elements. Because of the addition of new elements in the CSS style reset,
  more style definitions have been added to the
  `src/styles/abstract/_commons.scss` file to configure elements in general
  after reset and to define semantic variables.
- All comments in the `.scss` files has been made using slashes (///).
- The `src/styles/base/_colors.scss`, `src/styles/base/_sizes.scss`,
  `src/styles/abstract/_define-map.scss` and
  `src/styles/abstract/_constants.scss` files have been copied to the
  organization repository and included in the files listed in
  `download.config.json`.
- The `src/styles/constants.json.njk` template was created, which composes a
  JSON file, at build time, with the definitions of CSS variables that are
  immutable. This file was also copied to the organization's repository.
- The file `src/DeviceScreen.ts` was created, which defines an abstract class
  with only static methods and properties (it should not be instantiated). This
  class provides information about the device screen, updated whenever the
  screen is resized. Its use in the project has not yet been implemented.
- Global definitions have been changed to exports. The `appEngine.ts` file has
  been created to concentrate and export the main application definitions that
  were previously global declarations, so that they are accessible throughout
  the project. The definitions in this file are also exported in the
  `globalThis` object. The removal of global declarations was done to improve
  compatibility with ES Modules.
- The files `externalCmdWListTable.ts`, `externalFunctionTable.ts` and
  `outputFunction.ts` were created and the respective definitions that were in
  the `EvaluatorConfiguration.ts` file were moved to them. The functions
  related to graphs were moved to the `PlotEngine.ts` file, and are referenced
  in the other files. The plot functions still need to be implemented.
- The SVG files format setup in the `.prettierrc` has been set to use the HTML
  parser.

## 1.5.3

- All dependencies has been updated.
- OpenAIRE badges included in documentation.
- The application was completely restructured using Web components. Five Web
  components were created to generate the dynamic structure, previously created
  in the `Shell.initialize` method. The use of the `CreateHTMLElement` function
  was removed from the entire project, with its respective file. Web components
  are defined in a standardized way using method factories and generalized
  types and interfaces. Each Web component class has core definitions of
  properties and methods, static or not, based on factory functions and
  generalized types and interfaces.
- The `src/styles` directory was populated with `.scss` template definitions in
  a structure designed to serve the style definitions in a rationalized and
  standardized way throughout the project. The `src/styles/main.scss` file
  includes all these files and gives a description of the structure of the
  styles directory, with its files. The Web component's own style files are in
  each Web component's directory in `src/components/`. These Web components
  style files use and import the files in the `src/styles` directory. Style
  definitions common to more than one Web component are in
  `src/styles/component`. All colors and sizes are defined rationally in the
  `src/styles/base/_colors.scss` and `src/styles/base/_sizes.scss` files
  respectively. The definitions in the `src/base.css` and `src/main.css` files
  have been moved to the `.scss` files and these files have been removed. The
  `src/mais.scss` file has been created to be the entry point for Webpack
  configuration.
- A button to toogle light/dark mode colors has been created in the
  application's interface.
- Modifications were made to the `README.md`, `LEIAME.md` and `LEAME.md` files
  to announce the structure of the Web application in terms of Web components
  and SCSS templates. Because the Web component templates are inserted at the
  end of the `body` element during the Webpack build, it became unfeasible to
  use the application bundle through the CDN. So the old instructions for
  loading the bundle this way in these files were also removed. For the same
  reason the `src/save-bundle.cjs` file and related scripts in the
  `package.json` has been removed.

## 1.5.2

- The `collapsible-content-panel` **Web Component** has been created an used in
  the examples and readme panels. Some other components has been created in the
  `src/components/` directory but they are not yet full implemented and in use.
- All dependencies has been updated.
- Trademark notices in documentation and after abstract has been introduced.
- The `build.env` file has been removed and the packages `dotenv`,
  `dotenv-expand`, `dotenv-webpack`, `ejs` and `@types/ejs` has been removed
  too.
- The `build.config.json` file was created, which is imported by
  `webpack.config.json` to customize some Webpack build configurations.
- A script (`component.include.ts`) was created that processes the
  `component.include.json` file and generates the `components.ts` file used to
  import the project's components. The script also loads the content of the
  templates to be injected into the HTML.
- The use of `global.ShellPointer` inside the `Shell` class has been removed.
  The `ShellPointer` declaration has been moved to the `main.ts` file and the
  instantiation of `Shell` in the `bootstrap` function has been assigned to
  `global.ShellPointer`. The `bootstrap` function has been made asynchronous
  for this reason. The `export input` in the `main.ts` has been removed. The
  `global.ShellPointer` variable has been kept as it is required in the
  `EvaluatorConfiguration.ts` file.
- The `cross-env` package has been instaled as development dependency and the
  scripts in the `package.json` file has been made platform-independent.
- The `src/types/scss.d.ts` file has been renamed to
  `src/types/styles.scss.d.ts`. The definitions are specialized for importing
  styles from Web components in the form of a string.
- The `cleanNameList` method has been removed from `Shell` class. It's reduced
  to a single instruction: `this.nameList.replaceChildren()`. The
  `replaceChildren` with no arguments do the same: removes all child nodes.
- The `CreateHTMLElement` function has been converted to an arrow function,
  making its code more concise. The arguments were renamed to be more
  significant.
- The `fetchPolyfill` function has been changed to test if the native
  `Response` class is available using it if it is. Otherwise it creates an
  object imitating the methods of the `Response` class.
- Bug fixes and improvements to the `src/styles/abstract/_commons.scss` file.

## 1.5.1

- The MathJSLab logo has been modified. It is built on the MathJSLab
  organization repository, and the 'mathjslab-app' application downloads the
  logo-related files (and other common files too) from the organization
  repository using the `download-files.cjs` script, which also provides a means
  to clean up the downloaded files. The download of these files is triggered by
  the script in the `package.json` file called "download-resources".
- Some changes to the `package.json` file scripts, including scripts to install
  and remove dependencies related to the android apk build.
- Various packages are installed as project development dependencies, among
  them the packages necessary to build Nunjucks templates such as Eleventy, EJS
  and SASS templates. The `data` directory was created to support the building
  of Nunjucks templates using Eleventy (with `script/helper/EleventyUtil.mjs`).
- The `src/build-configuration.json` and `sitemap.xml` files is now generated
  by Nunjucks templates. Previous scripts used to generate this files has been
  removed.
- The `src/component/` directory has been created to contain reused components
  using the **Web Components** suite. The `src/style/` directory has been
  created to contain CSS stylesheets, SASS templates and other related files.
  It has been populated with a subdirectory structure and some `.scss` template
  files.
- The `src/types/` directory has been created with `src/types/scss.d.ts` file
  to tells TypeScript that any file with the `.scss` extension can be imported
  as a module that exports a string. The `tsconfig.json` file has been modified
  to include `paths` and `typeRoots` fields pointing to this type definitions
  directory.
- The `script/tsconfig.json` file has been created with TypeScript
  configurations for the build scripts in the `script` directory. The
  `eslint.config.cjs` file has been enhanced to reflect these updates.
  Additional rule sets have been added. Rules for all build-time code are now
  more permissive. A rule has been added to lint JavaScript files too.

## 1.5.0

- The application has been renamed to 'mathjslab-app', with the repository also
  being renamed. All references to the name have been updated.
- The '@capacitor/core' and '@capacitor/android' packages has been installed as
  regular dependencies and '@capacitor/cli' package has been installed as
  development dependency. Build scripts for android apk added in 'package.json'
  file. The generated directory 'android' by apk build scripts added to
  exclusion in '.gitignore' file.

## 1.4.0

- Dependencies update.
- The application has been renamed to 'mathjslab-demo', with the repository
  also being renamed. All references to the name have been updated.
- The '.gitignore' file has been revised, removing unnecessary selections.

## 1.3.0

- Change repository owner to MathJSLab GitHub organization:
  https://github.com/MathJSLab . Changes in repository references in
  'package.json' file and documentation.
- The 'dotenv' and 'dotenv-webpack' packages has been installed and some
  boilerplate values has been defined as environment variables in the
  'build.env'. The exception to save this file in the repository has been added
  to '.gitignore' file and 'webpack.config.ts' has been modified too to include
  plugin and environment variables use.
- Changes in the 'webpack.config.ts': `path.resolve` changed to `path.join`
  when possible. More rational path specifications. JavaScript files selection
  removed from regular expression test (`configuration.module.rules[0].test`).
  The exclude field has been specified by full path. The `ignoreWarnings` field
  has been removed. The entire configuration file has been revised.
- The 'images/icons' directory has been removed. Multi-sized versions of the
  'mathjslab-logo.svg' file have been created in PNG format in the 'images'
  directory. And two versions (light and dark) of the favicon have also been
  created. The definitions of the standard and maskable icons in the
  'manifest.json' file are the same.

## 1.2.4

- The 'script' directory has been renamed to 'm-file' and the 'util' directory
  has been renamed to 'script'.
- The 'clean-package-lock.cjs' file was copied from the mathjslab package to
  the 'script' directory and the corresponding build script was created in the
  'package.json' file.
- The constant `modulesConfiguration` in 'DynamicModule.ts' was moved to a
  static property inside DynamicModule class.
- The 'ts-node' package has been removed and the 'tsconfig-paths' and 'tsx'
  packages have been included in the development dependencies. Webpack set to
  run under 'tsx' in 'package.json' scripts.
- Improvements to the 'webpack.config.ts' file to remove the need to configure
  the NODE_ENV environment variable before building with Webpack. Webpack
  configuration was hardcoded as factory.
- Changes in 'manifest.json' file ("description" and "categories" fields).
- Changes to build scripts ('script' directory): some console messages issued
  using `console.warn` instead of `console.log`.
- Change `throw new Error( ...` to `throw new URIError( ...` in function
  `loadText()` in the 'main.html' file.
- Setting Open Graph meta tags in the 'main.html' file. The files
  'mathjslab-logo-1200x630.svg' and 'mathjslab-logo-1200x630.png' have been
  added to the 'images' directory.

## 1.2.3

- Domain setup (mathjslab.com). Set as "homepage" in 'package.json' file.
- Dependecies update.
- Configurations in '.eslintrc.js' (removed) modified to flat config in
  'eslint.config.js'.
- File '.npmrc' created. Configuration legacy-peer-deps set to true.
- Badge 'GitHub Created At' added to 'README.md' (and portuguese 'LEIAME.md'
  and spanish 'LEAME.md').
- Changes in MathMarkdown.initialize (`renderer` methods definition) due to
  marked package updates.
- Redefinition of "keywords" in 'package.json' and 'meta' HTML tags. Same
  keywords set in "categories" of 'manifest.json'.
- Updates to the 'robots.txt' file and the creation of the 'sitemap.xml' file
  for better SEO practices.
- The application title has been changed to 'MathJSLab'. The application is the
  project page.

## 1.2.2

- Files 'importUMD.ts' and 'DynamicModule.ts' to load external modules by CDN
  dynamically. Now 'ScriptLinkLoad.ts' is unused and removed.
- [Plotly.js](https://plotly.com/javascript/) to generate graphics.
  "@types/plotly.js" devDependencies installed.

## 1.2.1

- Full responsiveness, including light/dark mode.
- Button and command 'openfile' to open file from computer.
- File names converted to camel case.
- Polyfill for `window.fetch` (for old browsers) and
  `window.showOpenFilePicker` (for other than Chrome).
- Functions from `basic-dom-helper` package moved to inside project (files
  'createHTMLElement.ts' and 'ScriptLinkLoad.ts') and `basic-dom-helper`
  package dependency removed.
- Mermaid charts rendered in markdown files.
- Open files from device with `load()` and `markdown()` (without parameters).

## 1.2.0

- Support for multiline statements.
- External function names assigned in `Evaluator.localTable` with random UUID.
- Logo in svg format (at images/mathjslab-logo.svg).
- Start implementation as a Progressive Web Application. The file
  'manifest.json' has been created and the folder images/icons has been created
  too with icons.
- Improves in responsiveness.

## 1.1.1

- Translations of 'README.md' file to portuguese 'LEIAME.md' and spanish
  'LEAME.md'
- Translation of spanish help completed.
- Multiple languages and menu of language selection.
- Creation of bootstrap function in evaluator-configuration.ts file.
- Changes in build scripts of package.json.
- Creation of script folder with some examples.
- Creation of CONTRIBUTING.md and CODE_OF_CONDUCT.md files.
- Creation of 'Contributing' session in 'README.md' file (in portuguese
  'LEIAME.md' and spanish 'LEAME.md' too).
- More examples (to test multidimensional arrays).

## 1.1.0

- Project launch.
- Translation of portuguese help completed.
- `markdown` function.
- Bug fix in aliasTable (remove some overlaps).
- doc folder created with some markdown files for tests.
