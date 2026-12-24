# Erica Silver portfolio

One static page in plain HTML and CSS, with no build step. The only script is the New York clock.

- `erica-silver/public/index.html`: all copy. The last-updated date is in the footer.
- `erica-silver/public/styles.css`: all layout.
- `erica-silver/public/fonts/`: subset Newsreader and Inter, with their licenses.
- `erica-silver/wrangler.jsonc`: Cloudflare configuration. Everything in `public/` is served, so keep notes out of it.

Merging to `main` deploys the site.

## Layouts

| Window width | Layout |
|---|---|
| 1280px and up | Large opening sentence over two columns, plus a third column that leans from top left to bottom right |
| 601 to 1279px | One straight column |
| 600px and down | One column; the first two paragraphs and sections 02 to 05 zigzag |
| Print | One Letter page, without the clock |

- The web layout starts at 1280px on purpose. Its text scales with the window, and at 1024px it fell to 13.5px with 8px section labels. Do not lower the breakpoint without solving that.
- In the web layout, section labels are at least 11px and each takes exactly one text line. Their `line-height` and `margin-top` are 1.4 times the `.cols` font size, so change them together.
- The columns are fitted line by line with `shape-outside` floats. After changing copy, fonts or sizes, check the shapes and refit them if needed. `.tower` is 42 lines tall, and `--n` is each zigzag's height in lines.

## Checking a change

Serve `erica-silver/public` over HTTP (font and style paths start with `/`) and look at it at 390, 600, 601, 768, 1279, 1280, 1440 and 1920px:

- no sideways scrolling
- the third column still leans and ends inside `.tower`
- axe reports no violations

axe marks color contrast as "needs review" at 390px and from 1280px up, because the empty shape floats sit over the text. The background is plain white: `#111` is about 18.9:1 and `#e30613` about 4.9:1, both above the 4.5:1 minimum.

Last checked December 2026 in Chromium only: no axe violations at 390, 768, 1024, 1279, 1280 and 1440px. Safari, Firefox, screen readers and keyboard use have not been tested.

## Follow-up

Open as of December 2026. Remove items as they are done.

- [ ] Test in Safari and Firefox.
- [ ] Test with a screen reader and by keyboard.
- [ ] Open every external link and confirm that it goes to the right place.
- [ ] Set the page address (`og:url`, canonical link) and a sharing image (`og:image`). Ask the owner for both.
- [ ] Fix Cloudflare branch previews, which fail. In Cloudflare, their build root is `/` and should be `/erica-silver`. `wrangler.jsonc` also needs `"previews": {}`. Get the owner's go-ahead first. Production builds are separate and work.
