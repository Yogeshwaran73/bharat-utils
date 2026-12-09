# Contributing to bharat-utils

Thanks for helping. Good first issues usually take 10 to 20 minutes and don't need any knowledge of the codebase.

## 1. Pick an issue

Open the [good first issues](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22), choose one, and comment **"I'll take this"** so nobody else works on it at the same time.

## 2. Fork and clone

Click **Fork** at the top right of the repo, then run:

```bash
git clone https://github.com/<your-username>/bharat-utils.git
cd bharat-utils
npm install
git checkout -b my-feature
```

## 3. Write the code

Every unfinished function (🚧 in the README) already has a file in `src/` with a stub that throws `"not implemented"`. Replace the stub with your code.

`src/parsePAN.ts` with `tests/isValidPAN.test.ts` is a good one to copy from.

### How the code is laid out

- `src/<name>.ts`: one public helper (or a small family, like `parseMICR` and `isValidMICR`) per file.
- `src/data/`: lookup tables. `states.ts` is the only place state names, GST codes and plate codes live; add or fix a code there and every helper picks it up.
- `src/internal/`: shared plumbing that isn't exported. Use `compact()` from `internal/text.ts` to normalise identifiers (it drops spaces and hyphens and uppercases), and `calendarDay()` from `internal/dates.ts` whenever you need the date of a `Date`.

### Conventions

- `isValidX` returns a boolean and never throws. `parseX` returns an object or `null`. Formatters throw `TypeError` for the wrong type and `RangeError` for a value they can't handle.
- Read dates through `calendarDay()`, never `getDate()`/`getMonth()`, so results don't depend on the machine's time zone.
- Say where a rule comes from in a comment if it isn't obvious (an RBI circular, the Income Tax site, NPCI's spec).
- Keep comments for the *why*. The code should say the *what*.

Rules:

- For a stub issue, only change the files it lists (usually `src/<name>.ts` and a new `tests/<name>.test.ts`). Stub exports are already in `src/index.ts`.
- No runtime dependencies.
- Never use real PAN, Aadhaar or phone numbers in tests. Make them up; for checksummed IDs, generate one that passes.

## 4. Test

```bash
npm test            # run the tests
npm run typecheck   # check types
TZ=Pacific/Kiritimati npm test   # optional: what CI also runs, to catch time zone bugs
```

All of them must pass.

## 5. Open a pull request

```bash
git add .
git commit -m "feat: add isValidPAN"
git push origin my-feature
```

On GitHub, click **Compare & pull request**. Write `Closes #<issue number>` in the description so the issue closes when your PR is merged.

## Can't use the terminal?

You can do it all in the browser. Open your fork, press the **`.`** key to open the web editor (github.dev), edit the files, commit to a new branch, then open a PR. CI will run the tests for you.

## Proposing a new helper

Got an idea for something Indian developers keep rewriting? [Open an issue](../../issues/new) describing:

- what the function does, with 3–4 input → output examples
- where the rules come from (an official source, if there is one)

Once a maintainer labels it `good first issue` or `help wanted`, anyone (including you) can pick it up.

## Commit message style

`feat: add <function>`, `test: ...`, `docs: ...`, `fix: ...`

## Releases

The package is published on npm as [`@yogeshwarans7/bharat-utils`](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils). Maintainers publish new versions after merging; contributors don't need to do anything for releases.
