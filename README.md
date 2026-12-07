# Dreamsphere Character Sheet Generator — Page 1

A static, client-side web app (plain HTML/CSS/JS, no build step, no dependencies, no backend, no accounts).
Pick up to three classes, subclasses and class levels; the Page 1 sheet fills in its class columns and prints on one US Letter page.

## Run it
Open `index.html` in a browser, or serve the folder with any static host. State is kept in the URL hash, so a link shares a configuration.

## Layout
| Path | Purpose |
|---|---|
| `index.html`, `css/style.css` | UI and print rules (`@page` US Letter, margin 0) |
| `data/classes/*.js` | Rules database, one file per base class (format: `data/FORMAT.md`). No presentation code. |
| `js/config.js` | Campaign settings, e.g. `allowedBooks` to restrict sourcebooks |
| `js/rules.js` | Rules access layer (feature filtering, scaling, optional features). Reusable by Pages 2-4. |
| `js/sheet.js` | Page 1 renderer: dynamic class columns and auto-fitting of long feature lists |
| `js/sheet-art.js` | **Generated** static sheet art, converted from the supplied PDF by `tools/pdf2svg.py` |
| `tools/` | `pdf2svg.py`, `lint_rules.py`, `run-tests.ps1`, `print-check.sh` |
| `tests/` | Browser test page (`tests/test.html`); run headless with `tools/run-tests.ps1` |
| `docs/COVERAGE.md` | Every subclass in the database with its source |

Adding Pages 2-4: add a new renderer next to `js/sheet.js` reusing `js/rules.js` and `data/`.

## Tests
- `powershell tools/run-tests.ps1` runs `tests/test.html` in headless Edge/Chrome: database integrity, the brief's Bard/Warlock examples, dropdown logic, and an exhaustive render of every class x subclass x level 1-20 (2,466 cases) checking nothing is dropped or overflows its column.
- `sh tools/print-check.sh` prints sample configurations to PDF through headless Edge and checks 1 page at 612 x 792 pt.
- `python tools/lint_rules.py data/classes` validates the data files.

## Hosting (free, static) — prepared, NOT deployed
GitHub Pages: push this folder to a GitHub repository, then Settings -> Pages -> Deploy from branch `main` / root. Cloudflare Pages: connect the repository, no build command, output directory `/`.

Steps once deployment is authorised: create an empty GitHub repository, `git remote add origin <url>`, `git push -u origin main`, then repository Settings -> Pages -> "Deploy from a branch" -> `main` / `(root)`. The site is then served at `https://<account>.github.io/<repo>/`. `.nojekyll` is included so files are served as-is. All asset paths are relative, so project-page subpaths work. Nothing requires a build, secrets or paid service.

## Review artefacts
`previews/` (PNG preview + printable PDF for four review configurations), `screenshots/` (desktop and 360/390 px phone UI), regenerated with `tools/make-deliverables.sh` and `tools/make-screenshots.sh`.
