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
| 1000 to 1279px | Essay in one column on the left; the third column still leans on the right |
| 601 to 999px | One straight column, 560px wide at most |
| 600px and down | One column; the first two paragraphs and sections 02 to 05 zigzag |
| Print | One Letter page, without the clock |

- The page is centered: 1440px wide at most, or 608px in the one-column layout, including side padding.
- The web layout starts at 1280px on purpose. Its text scales with the window, and at 1024px it fell to 13.5px with 8px section labels. Do not lower the breakpoint without solving that.
- The 1000 to 1279px layout exists so the right side does not look empty when the window narrows. Its two shape floats are 46 lines tall, to match the text.
- From 1000px up, section labels are at least 11px and each takes exactly one text line. Their `line-height` and `margin-top` are 1.4 times the `.cols` font size, so change them together.
- The columns are fitted line by line with `shape-outside` floats. After changing copy, fonts or sizes, check the shapes and refit them if needed. `.tower` is 42 lines tall, and `--n` is each zigzag's height in lines.

## Checking a change

Serve `erica-silver/public` over HTTP (font and style paths start with `/`) and look at it at 390, 600, 601, 768, 999, 1000, 1279, 1280, 1440 and 1920px:

- no sideways scrolling
- equal space on the left and right
- the third column still leans, and from 1280px up it ends inside `.tower`
- axe reports no violations

axe marks color contrast as "needs review" at 390px and from 1000px up, because the empty shape floats sit over the text. The background is plain white: `#111` is about 18.9:1 and `#e30613` about 4.9:1, both above the 4.5:1 minimum.

Last checked December 2026 in Chromium only: no axe violations at 390, 768, 1000, 1120, 1279, 1280 and 1440px. Safari, Firefox, screen readers and keyboard use have not been tested.

