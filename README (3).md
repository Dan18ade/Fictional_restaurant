# Tin &amp; Tide

A three-page website for a fictional restaurant — a small conservas counter serving tinned seafood, bread and sherry. Built as a portfolio piece.

**Tin & Tide does not exist.** The name, address, email, prices and menu are invented. Nothing here is copied from or intended to represent a real business.

## What's here

```
index.html      The counter — hero, what the place is, four featured tins
menu.html       Full menu: tins, plancha, bread, drinks
visit.html      Hours, address, long-table enquiry form
css/styles.css  All styling, tokens at the top
js/main.js      Scroll reveals + form validation
```

No build step, no dependencies, no framework. Open `index.html` in a browser and it works.

## Design notes

The subject is tinned fish, so the visual language comes from tins: a stamped lid as the hero, menu items set as printed labels with hairline borders, and a monospace face carrying the things a real tin tells you — net weight, packing year, origin.

**Palette** — sea-glass ground (`#E2E5DF`), petrol ink (`#12303A`), oxidised tin (`#9AA6A3`), brine teal (`#2A6F6B`), litho label red (`#C4442E`).

**Type** — Bodoni Moda for display, Karla for body, Space Mono for data. Loaded from Google Fonts.

All colours and spacing live in the `:root` block at the top of `css/styles.css`. Change them there and the whole site follows.

## Publishing on GitHub Pages

1. Create a repository and push these files to the root (not inside a subfolder).
2. Repository **Settings → Pages**.
3. Under **Source**, pick **Deploy from a branch**, choose `main` and `/ (root)`.
4. Save. The site appears at `https://<username>.github.io/<repo>/` in a minute or two.

The `.nojekyll` file tells Pages to serve the files as-is rather than running them through Jekyll.

## Reusing it

Swap the content in the HTML and the tokens in the CSS and this becomes a different restaurant. Things worth changing first:

- Currency — prices are plain text (`£9`), find and replace.
- The form in `visit.html` validates but sends nothing. Point it at Formspree, Netlify Forms or your own endpoint before using it for real.
- The lid SVG in `index.html` is hand-written. The rim text is a `<textPath>` with `textLength` set to the circle's circumference, so it always wraps exactly once — change the words, not the number.

## Licence

Code is free to reuse. The written copy is here to show tone; rewrite it for your own project.
