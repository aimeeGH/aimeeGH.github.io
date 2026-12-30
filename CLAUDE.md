# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About this site

This is Aimee Xu's personal website, aimeexu.com. It is plain HTML, CSS and JavaScript, with nothing to install, build or test. GitHub Pages hosts it, and pushing to `main` updates the live site.

## Previewing on this computer

Paste this into a terminal, then open http://localhost:8000. Press Ctrl + C to stop. (The basic `python3 -m http.server` breaks the site's links, because they leave off `.html`.)

```sh
python3 -c '
import http.server, os
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        f = super().translate_path(p)
        return f + ".html" if not os.path.exists(f) and os.path.exists(f + ".html") else f
http.server.test(H, port=8000, bind="127.0.0.1")'
```

## How the site is put together

Each page has its own copy of the menu, footer, colors and styles. To change one of these everywhere, change it on every page.

Only two files are shared:

- `theme-toggle.js` runs the light/dark button, sets most dark mode colors, and keeps the copyright year current. Its dark mode colors often override a page's own, so check both modes after changing any styles.
- `handwriting.css` draws the signature logo.

Some pages are different:

- The sushi, rent and Equinox calculators have their own designs and no site menu. Equinox is always dark.
- `aapi.html` is hidden from search engines on purpose. Keep it out of `sitemap.xml`.
- `doomscroll-mosaic.html` is Aimee's personal scrapbook, with no site menu. It is hidden like `aapi.html`: keep it out of the menu and `sitemap.xml`. Call the things in it "scraps", never "pins". Scraps are never stored in this repo, which is public. They live in the browser and, if sync is on, in a separate private GitHub repo. `scrap-it.shortcut` is the iPhone Share menu shortcut that sends scraps to that private repo's `inbox/` folder.
- `piano.html` is live, but its menu link is turned off on every page.

## Seasonal homepage

`index.html` changes its look by date. The dates are written in the code near the top of the file, for the 2026–27 season only:

- **December:** snow, holiday colors and string lights
- **January:** black and gold with a New Year photo; the string lights come down (the code calls this `new-years-day`, but it lasts all month)
- **February:** pink bows, with black lace in dark mode; the greetings section goes away
- **March:** the snow and holiday colors stay until the end of the month

To see a look early, add `?preview=newyear`, `?preview=feb1` or `?preview=mar1` to the homepage address. The snow and holiday colors ignore these and always follow the real date.

## Adding a post

1. Copy a recent post and change its content. At the top of the file, update the title, description, web address and sharing image everywhere they appear.
2. Add it to the top of the list in `blog.html`.
3. Add a card to the Writing section of `index.html`, with a 640×480 image.
4. Add it to `sitemap.xml` with today's date.
