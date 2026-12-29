# punctuationwizard-tools

The tools behind [punctuationwizard.app](https://punctuationwizard.app): a tool catalog
(`tools.js`) and one browser module per tool (`features/`). It is a library with no build,
no server, and no runtime dependencies. The site installs it from GitHub as an npm package
and supplies the page, the styling, and the mounting code.

## Governing standard

This repo follows **tgwab-standards**, which is private and not copied here. In the
workspace it is at **`../tgwab-standards/`**; read `DEV-STANDARDS.md` there (`DS §N`)
rather than working from memory. The sections that matter most here are §10 (Class A: this
repo is public and MIT) and §15 (CI and the lint rule).

## Commands

- `npm ci`, with the Node version in `.nvmrc`.
- `npm run lint`: ESLint over the whole repo.
- `npm test`: `node --test`. One file: `node --test test/punctuation-fixer.test.js`.
- There is no build and no deploy step here. **A merge doesn't change the site.** The site's
  lockfile pins one commit of this repo, so a change reaches visitors only when the site
  updates that pin and deploys.

## Architecture

- A tool is two things that must agree: an entry in `tools.js` and `features/<id>.js`. The
  site builds its cards, tool pages, and metadata from the catalog, so an entry with no
  module is a broken page. A tool whose interface lives in the site sets `repoPath: null`.
- Most modules pass their transforms to `createEditor` in `features/_editor.js`. A change
  there reaches every one of those tools.
- Text changes are pure functions (`transforms`, the report functions, `GROUPS`), exported
  so they can be tested without a page. Keep them free of the DOM.
- The package exports only `./tools` and `./features/*`. A renamed or moved module breaks
  the site's import.

## Traps

- **Only the Punctuation Fixer has tests.** A green `npm test` says nothing about a change to
  another tool.
- `window.tw.toast` belongs to the site. Call it as `window.tw?.toast(...)`, or a page
  without it throws.
- Nothing may leave the visitor's device, and no runtime dependency may be added. The
  README promises both to the public.
- `test/fixtures/xss-lint-fixture.js` holds deliberate hazards, and ESLint ignores it on
  purpose. It, its test, and `eslint.workerd-globals.js` are copies from the standards repo:
  change them there, then copy them back.
- `ci` skips the install, lint, and tests on a docs-only change and still reports success.
