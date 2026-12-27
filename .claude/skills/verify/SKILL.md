---
name: verify
description: "Check a change to the Bruin Biotech website by building it, using the running site and trying to break it. Use before calling a site change done or committing it, including edits to content/."
user-invocable: true
---

Run everything from bruin-biotech-website. Node is in `~/node/bin`, so start with `export PATH=$HOME/node/bin:$PATH`.

1. Build: `npm run build`. Then `npm run lint`: `Navbar.tsx` already had one setState-in-effect error on 2026-12-24, so look for new ones.
2. Open the site on port 3000. If it is already running, use that one and leave it running. Otherwise start `bbi-website` from Sumer-Brain's `.claude/launch.json`.
3. Look at the page you changed, then try to break it: phone width (375px), light and dark theme, a reload, the menu, a very long name, a missing photo or PDF, an empty list. Click every link and PDF you touched.
4. Load the other pages too: `/`, `/team`, `/our-work`, `/recruitment`, `/contact`, `/admin`. `/our-work/pitches` should redirect to `/our-work#portfolio`.
5. `/admin`: "Publish changes" is real. With `GITHUB_TOKEN` set it commits to the live site; without it, it rewrites files in `content/`. Only press it when there is no token, and undo your test edit afterwards.
6. Say what you ran and what it showed. If it didn't build or start, give the error.
