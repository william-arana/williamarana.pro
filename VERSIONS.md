# Site versions

A log of the big versions of williamarana.pro, so any of them can come back.

## 2: one-page, AI-focused site (Dec 22, 2026, live)

- One home page (intro, day board, re-engagement list, prospect page, what I bring, experience, other builds) plus `/resume/` with a PDF.
- `/about/` and `/portfolio/` redirect to the home page. The redirects are temporary (302), so switching back works right away.
- GameDay, Dreamstate, Selekt, Builds and Next stay up at their old links, not in the menu.
- Fidget toy removed.

## 1: "William Arana's Projects" (Nov 25 to Dec 22, 2026)

- Multi-page site: Home, About, Portfolio, GameDay, Dreamstate, Selekt, Builds, Next, with the fidget toy.
- Saved in full on the branch `old-site-2026-12-22` (commit `6c60de8`).
- The two separate board demos it linked to are saved in the work-samples repo on the branch `old-two-boards-2026-12-22`.

### How to switch back to version 1

Ask Claude: "switch williamarana.pro back to version 1 from VERSIONS.md." Or by hand:

    git checkout main && git pull
    git checkout -b restore-v1
    git rm -rq . && git checkout old-site-2026-12-22 -- .
    git checkout main -- VERSIONS.md
    git commit -am "Restore site version 1"

Then open a pull request and merge it. Don't delete the `old-site-2026-12-22` branch.
