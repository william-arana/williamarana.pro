#!/usr/bin/env python3
"""Build williamarana.pro into ./public.

Each page in pages/ holds only its <main> content. This script wraps every
page in the shared layout (head, header nav, footer) so the nav and footer
live in one place. No dependencies beyond the Python standard library.

    python3 build.py          # writes ./public
"""
import hashlib
import html
import shutil
from pathlib import Path

ROOT = Path(__file__).parent
OUT = ROOT / "public"
SITE = "https://williamarana.pro"

NAV = [
    ("Home", "/"),
    ("About", "/about/"),
    ("Portfolio", "/portfolio/"),
    ("GameDay", "/gameday/"),
    ("Dreamstate", "/dreamstate/"),
    ("Selekt", "/selekt/"),
    ("Builds", "/builds/"),
    ("Next", "/next/"),
]

# source file in pages/  ->  (url path, <title>, meta description, active nav href)
PAGES = {
    "index.html": ("/", "William Arana", "William Arana, SDR in Santa Ana, CA, building sales tools with Claude.", "/"),
    "about.html": ("/about/", "About · William Arana", "Who William Arana is: how he thinks, what he does in sales, why he builds, and what he cares about.", "/about/"),
    "portfolio.html": ("/portfolio/", "Portfolio · William Arana", "SDR work samples: day board, prospect page, end of day review and more.", "/portfolio/"),
    "gameday.html": ("/gameday/", "GameDay · William Arana", "GameDay_stats, a fantasy football stats site at thegameday.zone.", "/gameday/"),
    "dreamstate.html": ("/dreamstate/", "Dreamstate · William Arana", "DS Companion, a fan site for Dreamstate SoCal 2026.", "/dreamstate/"),
    "selekt.html": ("/selekt/", "Selekt Collection · William Arana", "Selekt Collection, my independent label in Los Angeles: weekly [SLKT] Picks, label showcases and artist bios at selektcollection.com.", "/selekt/"),
    "builds.html": ("/builds/", "Builds · William Arana", "PhonePad, a floating Shorts player and Chrome extensions: small tools I built instead of paying for them.", "/builds/"),
    "next.html": ("/next/", "Next · William Arana", "What I'm building next: published extensions, Mac apps, more sports and more events.", "/next/"),
    "404.html": ("/404.html", "Page not found · William Arana", "This page doesn't exist.", None),
}

# Share image (assets/og/<name>.jpg, 1200x630) per page. Anything not listed uses home.
OG_IMAGES = {
    "/": "home",
    "/portfolio/": "portfolio",
    "/gameday/": "gameday",
    "/dreamstate/": "dreamstate",
    "/selekt/": "selekt",
    "/builds/": "builds",
    "/next/": "next",
}

# Runs before paint so a saved dark choice doesn't flash light first.
THEME_INIT = (
    "<script>try{var d=document.documentElement,s=localStorage,k=s.getItem('wa-theme')==='dark';if(k)d.setAttribute('data-theme','dark');"
    "var p=s.getItem(k?'wa-primary-dark':'wa-primary-light')||(k?'':s.getItem('wa-primary'))||(k?'ember':'forest');"
    "if(p==='ember')d.setAttribute('data-primary','ember')}catch(e){}</script>"
)


def header(active):
    links = []
    for label, href in NAV:
        cur = ' aria-current="page"' if href == active else ""
        links.append(f'<a href="{href}"{cur}>{label}</a>')
    return (
        '<a class="skip" href="#main">Skip to content</a>\n'
        '<header class="site-header"><div class="wrap">\n'
        '  <a class="brand" href="/"><span>William Arana&#39;s</span><em>Projects</em></a>\n'
        f'  <nav class="nav" aria-label="Main">{"".join(links)}</nav>\n'
        '  <button id="settings-cog" class="cog" type="button" aria-label="Settings" aria-expanded="false" aria-controls="settings-panel" title="Settings">'
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3"/>'
        '<path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>\n'
        '  <div class="settings-panel" id="settings-panel" hidden>\n'
        '    <p class="settings-title">Settings</p>\n'
        '    <fieldset><legend>Appearance</legend>\n'
        '      <div class="seg"><label><input type="radio" name="site-theme" value="light"> Light</label>'
        '<label><input type="radio" name="site-theme" value="dark"> Dark</label></div>\n'
        '      <p class="set-sub">Primary color</p>\n'
        '      <div class="seg"><label><input type="radio" name="site-primary" value="forest"><i class="sw sw-forest"></i> Forest</label>'
        '<label><input type="radio" name="site-primary" value="ember"><i class="sw sw-ember"></i> Ember</label></div></fieldset>\n'
        '    <fieldset><legend>Fidget toy</legend>\n'
        '      <label class="set-row"><input type="checkbox" name="fidget-on"> Show the toy</label>\n'
        '      <p class="set-sub">Version</p>\n'
        '      <label class="set-row"><input type="radio" name="fidget-style" value="shards"> 1 · Shards</label>\n'
        '      <label class="set-row"><input type="radio" name="fidget-style" value="julia"> 2 · Julia mirror</label>\n'
        '      <label class="set-row set-sep"><input type="checkbox" name="fidget-auto"> Auto mode</label>\n'
        '      <p class="set-help">Slowly zooms in and reveals new shapes on its own, like a fractal zoom video.</p>\n'
        '      <label class="set-row set-sep"><input type="checkbox" name="fidget-gravity"> Enable movement</label>\n'
        '      <label class="set-row"><input type="checkbox" name="fidget-wander"> Auto movement</label>\n'
        '    </fieldset>\n'
        '  </div>\n'

        "</div></header>"
    )


FOOTER = """<footer class="site-footer"><div class="wrap">
  <span>&copy; 2026 William Arana &middot; Santa Ana, CA</span>
  <nav aria-label="Contact">
    <a href="https://github.com/william-arana" rel="me">GitHub</a>
    <a href="https://www.linkedin.com/in/williamarana" rel="me">LinkedIn</a>
    <a data-email href="/about/">Email</a>
  </nav>
</div></footer>"""


# Changes whenever the CSS or JS changes, so browsers and the page-swap router pick up new versions.
ASSET_V = hashlib.sha1(b"".join((ROOT / "assets" / f).read_bytes() for f in ("style.css", "site.js", "fidget.js"))).hexdigest()[:10]


def render(body, path, title, desc, active):
    canonical = SITE + (path if path != "/404.html" else "/")
    og_image = f"{SITE}/assets/og/{OG_IMAGES.get(path, 'home')}.jpg"
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{canonical}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="William Arana's Projects">
<meta property="og:image" content="{og_image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{html.escape(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{og_image}">
<meta name="theme-color" content="#F0E6C8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#14281D" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/style.css?v={ASSET_V}">
{THEME_INIT}
<script src="/assets/site.js?v={ASSET_V}" defer></script>
<script src="/assets/fidget.js?v={ASSET_V}" defer></script>
</head>
<body>
{header(active)}
<main id="main">
{body.strip()}
</main>
{FOOTER}
</body>
</html>
"""


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(ROOT / "assets", OUT / "assets")
    for name in ("_redirects", "_headers", "robots.txt", "favicon.ico", "apple-touch-icon.png", "site.webmanifest"):
        if (ROOT / name).exists():
            shutil.copy(ROOT / name, OUT / name)
    for src, (path, title, desc, active) in PAGES.items():
        body = (ROOT / "pages" / src).read_text()
        dest = OUT / (path.strip("/") or "") / "index.html" if path.endswith("/") else OUT / path.lstrip("/")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(render(body, path, title, desc, active))
        print("built", dest.relative_to(ROOT))
    # Unlisted draft of the new one-page site at /preview/. A full HTML page with its own CSS:
    # no shared header, no fidget toy, not in the nav, marked noindex.
    (OUT / "preview").mkdir()
    shutil.copy(ROOT / "pages" / "preview.html", OUT / "preview" / "index.html")
    print("built public/preview/index.html")
    # The resume page. Its PDF (assets/resume/) comes from the Word resume template, so remake it after any edit here.
    (OUT / "preview" / "resume").mkdir()
    shutil.copy(ROOT / "pages" / "preview-resume.html", OUT / "preview" / "resume" / "index.html")
    print("built public/preview/resume/index.html")


if __name__ == "__main__":
    main()
