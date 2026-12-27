# williamarana.pro style guide

The source of truth for how this site looks and reads. Every new page follows it. Update it here when a decision changes.

## Home and resume (since Dec 22, 2026)

The home page is one simple page: who William is, what he's done, what he brings. Short copy, AI work first, no overexplaining. `pages/index.html` and `pages/resume.html` are complete pages with their own CSS, using the same palette. Rules below about numbered story sections describe the older inner pages (GameDay, Dreamstate, Selekt, Builds, Next), which stay up but aren't in the menu. No fidget toy anywhere.

## Feel

Deep forest and warm, yellow-leaning off-white. Calm, outdoorsy, professional. Two background layers:

- **Base shade:** a fade fixed to the screen. It stays still while content scrolls across it. Light mode fades off-white to white. Dark mode fades deep forest to black. Fades only ever go to white or black, never to another color.
- **Alternate shade:** a flat, solid color on `.shaded` sections that scrolls with the content. It has to be clearly different from the base, not a near match. Pages should feel built, not templated: big real screenshots, numbered sections, a story for every project.

## Color

### Light (default)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F0E6C8` | Base shade, top of the fixed fade. Deeper and yellower than Steady Leads' `#F1EFE8` so the fade to white is obvious |
| `--fade-to` | `#FFFFFF` | Bottom of the fixed fade |
| `--surface` | `#FFFDF7` | Cards, tiles, frames |
| `--shade` | `#E8E0C8` | Alternate shade: flat, scrolls with content |
| `--ink` | `#1B2620` | Body text |
| `--muted` | `#55625A` | Secondary text |
| `--line` | `#D9D0B6` | Borders. Keep edges visible against the light background |
| `--forest` | `#2B5140` | Primary accent, links, buttons |
| `--forest-deep` | `#1F3D30` | Headings on tinted areas, hover |
| `--moss` | `#6F8F5E` | Secondary accent, tags |
| `--ember` | `#B5481A` | Small accents only: section number rules, badges. Never a background fade, never body text |

### Dark (toggle)

| Token | Hex |
|---|---|
| `--bg` | `#14281D` |
| `--fade-to` | `#000000` |
| `--surface` | `#1A2E23` |
| `--shade` | `#17291F` |
| `--ink` | `#E9EFE7` |
| `--muted` | `#A5B4A9` |
| `--line` | `#283B30` |
| `--forest` | `#86BC98` |
| `--forest-deep` | `#B5DCC1` |
| `--moss` | `#9DBB8A` |
| `--ember` | `#E2895A` |

Implementation: the base fade is a `body::before` layer with `position: fixed` (works on iPhone, unlike `background-attachment: fixed`), going `--bg` at the top, about halfway to `--fade-to` at 45%, and fully `--fade-to` by 85% of the screen height. `.shaded` sections use a flat `--shade` with a 1px `--line` border top and bottom.

## Shape

- Boxes, cards, buttons, inputs, badges: **small radii**. `--r: 4px` for cards and tiles, `--r-sm: 3px` for buttons, inputs, badges and nav pills. (That is about 60% less than the first version's 10px / 8px / pill shapes.) No pill-shaped badges.
- Images and screenshots keep their own rounding: screenshots 10px, app icons about 22% of their size.
- Borders over shadows. Shadows are soft and short when used.

## Type

- System sans stack (`-apple-system, Segoe UI, Inter, Roboto, Arial`). Easy to read, no web font loading.
- Big display headings (40 to 64px) with tight letter spacing for hero areas. Section labels are small caps style eyebrows: uppercase, 12 to 13px, letter spaced, in `--moss`.
- Body 16 to 17px, line height 1.6. Max line length around 70 characters.

## Layout

- Max content width 1120px.
- Home page: hero, then one dedicated section per project, alternating image side. Each section is numbered (01, 02...) and has: eyebrow, title, the problem, what I built, a short "how I got there", a goal, and links. Screenshots are the links.
- Desktop screenshots sit in a simple browser frame. Mobile screenshots sit in a phone frame.
- Shaded and unshaded sections alternate so the page has rhythm.

## Writing

- First person, direct, casual-professional. Specific over general: real features, real numbers, real decisions.
- Every project explains the problem, the thought process, how it got built, and what's next.
- **No em-dashes joining clauses.** Use a period, a comma or a colon.
- Never mention Steady Leads or SoCal Pallet Co.
- Leave the personal CRM and the Mac reset helper off the site for now. Selekt Collection has its own page at /selekt/ and lives at selektcollection.com.
- Work pages use fake demo data only. No real Nuve Home customers, leads or notes.
- Don't write claims about data handling or terms compliance unless William asks for them.
- Name on the site is "William Arana". Don't use "Bill" on the home page.

## Page changes

Internal links don't reload the page. `assets/site.js` fetches the next page, swaps `<main>`, the title and the nav highlight, and updates the URL, so the header, and settings keep running with no interruption. Back/forward, anchors and new-tab clicks work as normal, and any failure falls back to a regular page load. Anything a page needs to set up (like the suggestions form) goes in `waInitPage()` so it runs after each swap.


## Icons and share images

- **Mark:** the header's forest diamond (a rotated square, small corner radius). It is the favicon and the app icon. No letters in the icon.
- **Favicon:** `assets/favicon.svg` is the diamond alone on a clear background, `--forest` in light and `#86BC98` in dark (follows the device setting). `favicon.ico` (16/32/48) is the same diamond for older browsers.
- **App icon:** the diamond on the cream fade (`#F0E6C8` to `#FFFDF7`), square with no transparency. `apple-touch-icon.png` is 180, `assets/icons/` has 192, 512 and a maskable 512. The diamond sits inside the center safe zone.
- **Share images:** `assets/og/<page>.jpg`, 1200x630, one per page, mapped in `OG_IMAGES` in `build.py`. Layout: wordmark top left, numbered eyebrow, big title, one line of copy, URL with an ember rule at the bottom, and a real screenshot (browser frame or phone frame) on the right. Builds uses the dark palette. New pages fall back to `home.jpg` until they get their own.


## Selekt Collection page

The one place the site borrows another brand. `/selekt/` and the home page's 04 section use the label's oxblood `#4B1013`, blush `#EAD2CF` and the black bar from the SLKT mark. The bar runs across the hero and sits next to each section number. Pixel labels use Silkscreen and the hero uses Inter Tight 800, both self-hosted in `assets/showcase/selekt/` and only used on Selekt sections. Everything else (cream fade, shaded sections, cards, header, footer) stays the site's own. Say "a fair split" for artist pay, never a number. Track counts from his library are never shown.


## Metronome

`/metronome/` is a standalone tool with its own look: a yellow wall in light mode, deep plum in dark, following the device setting. It is a complete page (`pages/metronome.html`) with its own manifest and service worker, so it installs to a Home Screen and works offline.
