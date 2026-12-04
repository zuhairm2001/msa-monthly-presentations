# MSA Monthly Connect Presentations

Monthly [Slidev](https://sli.dev) decks for the Microsoft Student Accelerator (MSA).

## Structure

```
assets/
  brand/            Shared brand marks (favicon, logos)
  headshots/        Reusable speaker & host headshots
  slides/           Shared MSA bookend slide images
theme/              Shared Slidev theme (layouts, components, styles, chrome)
template/slides.md  Starter deck with MSA opening & closing bookends
scripts/            Scaffold helper (npm run new)
2026/
  nov/              November 2026 — Build Your Profile: Make Uni Count
  dec/              December 2026 — Purpose to Product
```

## Usage

```bash
npm install
npm run dev -- 2026/dec/slides.md      # dev server (http://localhost:3030 · /presenter)
npm run build -- 2026/dec/slides.md    # static SPA in 2026/dec/dist/
npm run export -- 2026/dec/slides.md   # PDF (requires playwright-chromium)
```

Create a new month's deck:

```bash
npm run new -- 2027/jan
```
This creates `2027/jan/slides.md` from `template/slides.md` with the year and month filled in. Past decks stay self-contained snapshots while sharing layouts, components, styles, and assets from `theme/` and `assets/`.

## Presenting

### Co-presenting with multiple hosts

If two or more hosts want to control the slides and read the speaker notes at the same time, start Slidev with a password and a Cloudflare tunnel:

```bash
npm run dev -- 2026/dec/slides.md --remote=choose-a-password --tunnel
```

1. Slidev will print a **remote via tunnel** link (`https://….trycloudflare.com/presenter?password=…`) in your terminal.
2. Send that link to your co-presenter.
3. Both of you open the **presenter** view (`/presenter`). You'll both see the speaker notes, timer, and next-slide preview, and whoever clicks next/back moves the slides for everyone in sync.

### Screen sharing on Teams without showing presenter notes

Use two screens (or two separate browser windows):

1. Open the **slides view** (normal mode, e.g. `http://localhost:3030`) in one browser window and put it on your second screen (or mirror it to that display).
2. Open **presenter mode** (`http://localhost:3030/presenter`) in a second browser window on your main screen so you can read your notes and control the deck.
3. In Microsoft Teams, share **only the slides browser window** (not your whole screen). People on the call will only see the slides while you and your co-presenter work in presenter mode.

## Theme conventions

- **Assets**: Shared assets live in `assets/` (`brand/`, `headshots/`, `slides/`) and are served under `/assets/...` (e.g. `/assets/headshots/zuhair-malik.png`, `/assets/slides/mlsa.webp`). Add new speaker headshots to `assets/headshots/` so any future deck can reuse them. Deck-specific one-off images can still live in `<YYYY>/<mmm>/public/` and be referenced from `/...`.
- **Layouts**: `cover`, `default`, `center`, and `split` (`::right::` slot). All render `kicker:` above the title.
- **Components**: `MsLogo`, `MsaLogo`, `Card`, `Person`, `Timeline`, `QrCode`, `Browser`.
- **Styling**: Use `--ayu-*`, `--ms-*`, and `--msa-*` CSS variables; components accept a `tone` prop (`blue`, `orange`, `green`, `accent`, `purple`, `teal`, `red`). `class: brand` applies the MSA purple surface; `chrome: false` hides the footer and progress bar.
