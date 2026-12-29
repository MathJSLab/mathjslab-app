# Release preparation — 1.26.0

Application version `1.26.0`, lock release versions and the changelog heading
are prepared. Engine `3.0.0` and Markdown `0.13.1` are published. A new clean
installation with the [audit corrections](development-audit-remediation.md) has
now passed the **complete unchanged eight-step candidate gate**. Full and
production audits remain zero, and `npm ls --all` reports no invalid
resolutions. See the [current candidate record](release-validation-1.26.0.md).

## Current inputs and configuration

The manifest declares `mathjslab: ^3.0.0` and `mathjslab-markdown: ^0.13.1`;
the public lock was installed byte for byte without substitutions or
regeneration. The integrity-verified public engine matches the preserved
current local tarball and receipt; all engine and Markdown package files match
their public archives. No sibling links are used. The former
unpublished-engine, undecided-Markdown and invalid-resolution blockers are
historical. `verify:publication:config -- --json` reports `ready: true`, no
issues and exit 0; it checks release metadata separately from installation and
execution evidence.

The five scoped development overrides resolve the 30 observed development audit
entries. Direct ranges, scripts, Node requirements, original overrides and the
257 production lock records and dependency edges remain unchanged by the
remediation. This validation made no dependency change. Reevaluate these
overrides when their upstream consumers support corrected versions directly.

The first GitHub push, commit `83f40f4`, exposed a separate CI toolchain
mismatch: Node 22.23.5 bundled npm 10.9.9, whose override matching rejected the
corrected glob resolutions with `EUSAGE`. Automation now pins the validated
Node 26.12.1/npm 12.2.0 pair in GitHub Actions, CircleCI and Netlify. The app
requires npm 12.2.0+ and Node `^24.15.0 || >=26`; this satisfies npm's host
requirements and the renderer dependency requiring Node 24+. Only root engine
metadata changes in the lock; all 1,252 nonroot package records, versions,
integrities and edges remain identical to the successful candidate. The
dependency rules and security overrides were retained. See the
[CI follow-up](release-validation-1.26.0.md#ci-toolchain-follow-up).

## Current validation and output selection

The new candidate ran from `2026-12-29T16:45:22.962Z` to
`2026-12-29T17:28:14.469Z` using Node `26.12.1` and npm `12.2.0`. All eight
original steps passed with `sourceChanges: []`: the three builds,
documentation/catalogue/types, 67 Jest tests, 34 infrastructure tests, 16
legacy tests, 1,464 educational executions, 32 HDL asset comparisons, matching
runtime fingerprints, the full 339-case browser matrix, 77 production HDL cases
and chunk measurement. The matrix has 328 passes, 11 documented skips and zero
failures. All 431 emitted JavaScript-family files and 18 Wasm files validate.
The prior full-gate gap after audit remediation is closed.

The current complete output set is
`test-results/audited-candidate-1.26.0-jcwrEv/app/dist/`. Keep production
Workers, shared/lazy chunks, Wasm and `hdl/` with their entry points; include
`markdown-document/` when deploying standalone Markdown. The diagnostic
`markdown-test-worker/` probe is excluded by `.npmignore` and is not a
production deployment requirement. The checkout's existing `dist/` and
`report/` were preserved and do not contain this rebuild. Select one complete
validated production set without mixing outputs from different builds. There is
no whole-build byte-identity claim.

Existing lint/build warnings and the six opt-in HDL wrappers, three live OSM
cases and two Firefox WebGL host skips are documented in the candidate record.
The separate production HDL gate ran all 77 cases. The declared minimum Node
version and live OSM opt-in were not executed. Entry-only measurements exclude
shared/lazy resources and are not total startup or memory cost.

## Remaining release review

1. The final app diff, scoped overrides and complete
   [candidate evidence](release-validation-1.26.0.md) have been reviewed. The
   runtime, production build configuration and tests remain identical to the
   successful candidate. The subsequent CI correction changes automation and
   root engine metadata only, without changing the package graph. Final
   documentation corrections distinguish the published dependencies from
   earlier local-artifact checkpoints. The 30 baseline audit entries and
   post-remediation full-validation gap are resolved.
2. Review the documented coverage limits, base paths, hosting headers/policies
   and cache invalidation for the selected complete production output set.
3. Integrate the three pre-existing unstaged TS7 organization adjustments using
   `mathjslab-github`'s own authorized workflow:
   `input/resource/mathjslab-app/copy.repo.config.json`,
   `resource/mathjslab-app/copy.repo.config.json` and
   `types/tsconfig.webapp.json`. They protect the app-owned webapp
   configuration from shared copying and remove obsolete shared `baseUrl`. This
   validation only read the sibling repositories; their sources and indices are
   unchanged. Organization package publication is not a prerequisite. The
   app-only audit overrides and compatibility tests require no further
   organization propagation.
4. The user has authorized committing and pushing the reviewed app release to
   `MathJSLab/mathjslab-app` on `main`. The publication result is recorded
   under `test-results/release-review-1.26.0-2QqfKa/`. This authorizes the
   GitHub source publication and its existing integrations; no separate npm
   publication, release tag or manual site deployment is part of this action.
   Review the resulting CI and hosting integration status after the push. Site
   release requirements in item 2 and organization source integration in item 3
   remain separate handoffs.

Avoid `do:all`, `git:all`, `git:commit`, dependency-update and clone/copy
helpers during validation: they can modify resources, clean outputs or publish
Git changes. Keep the app-owned Plotly renderer, Webpack configurations,
Eleventy entry and ESLint settings in the app.

Current evidence is under `test-results/audited-candidate-1.26.0-jcwrEv/`,
including the original `app/test-results/candidate-AC5Jgu/report.json`, audits,
public-payload attestation, browser/HDL/chunk metrics and syntax reports. Final
documentation, runtime-control and configuration checks are in
`final-review/documentation-checks.json`; final source/index/sibling/artifact
preservation is in `preservation/preservation-audit-final.json`. The previous
candidate, remediation evidence and report texts remain intact. Only the three
release/audit reports changed in the source for that validation. The subsequent
GitHub publication review corrected the three READMEs, migration status,
architecture/sanitizer guidance, changelog wording and this handoff. Its
documentation checks and Git publication receipt are retained in the separate
release-review evidence directory above; the full candidate was not rerun for
these documentation-only corrections. The separate CI follow-up checks the
unchanged dependency graph with npm 12.2.0; the original full gate is not
relabeled as a new run for those metadata/automation changes.
