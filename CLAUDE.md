# Erica Silver portfolio

One static page in plain HTML and CSS, with no build step. The only script on the page is the New York clock.

- `erica-silver/public/index.html`: all copy. The last-updated date is in the footer.
- `erica-silver/public/styles.css`: all layout.
- `erica-silver/public/fonts/`: subset Newsreader and Inter, with their licenses.
- `erica-silver/worker.js`: runs on Cloudflare before every request and redirects `www.ericasilver.com` to `ericasilver.com`.
- `erica-silver/wrangler.jsonc`: Cloudflare configuration. Everything in `public/` is served, so keep notes out of it.

Merging to `main` deploys the site.

## Layouts

| Window width | Layout |
|---|---|
| 1280px and up | Large opening sentence over two columns, plus a third column that leans from top left to bottom right |
| Under 1280px | The mobile design: one centered column where the first two paragraphs and sections 02 to 05 zigzag |
| Print | One Letter page, without the clock |

- There are two designs only, web and mobile. The owner does not want an in-between design.
- The page is centered: about 1364px wide at most in the web layout, 501px in the mobile design, including side padding.
- Web: page width, gaps and text all scale with the window up to 1440px, so line breaks stay the same. Body text is 16px at 1280px and 18px from 1440px. Change these values together. Do not start this layout below 1280px, because the text gets too small.
- Web: all three columns end within a line of each other. The first two share 43.3% of the width and the third takes 56.7%, and the header and footer use the same column edges. If copy changes make the heights uneven, adjust this split and refit the third column.
- Web section labels are 11px and each takes exactly one text line. Their `line-height` and `margin-top` are 1.4 times the `.cols` font size.
- Mobile: body text is 17px at most. Below about 399px it scales with the screen (16.6px at 390px). From 399 to 501px the column stops growing with the text, so the side margins widen. Labels are 11px, as on the web.
- The columns are fitted line by line with `shape-outside` floats. After changing copy, fonts or sizes, check the shapes and refit them if needed. `.tower` is 39 lines tall, and `--n` is each zigzag's height in lines, with separate values for 501px and below.

## Checking a change

Serve `erica-silver/public` over HTTP (font and style paths start with `/`) and look at it at 320, 390, 430, 501, 502, 768, 1279, 1280, 1440 and 1920px:

- no sideways scrolling
- equal space on the left and right
- the third column still leans and ends inside `.tower`, and each zigzag is as tall as its text
- axe reports no violations

axe marks color contrast as "needs review" at every width, because the empty shape floats sit over the text. The background is plain white: `#111` is about 18.9:1 and `#e30613` about 4.9:1, both above the 4.5:1 minimum.

Last checked December 2026 in Chromium only: no axe violations at 390, 430, 502, 768, 1000, 1279, 1280 and 1440px. Safari, Firefox, screen readers and keyboard use have not been tested.

