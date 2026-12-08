# The thesis flyer

One letter-size page to print and post: "What we hold", the thesis in its four
levels. The site serves the finished PDF at `nazareneway.com/flyer-thesis.pdf`,
from the flyers page (`site/src/flyers.html`); this folder holds its source.

- `flyer.html` is the source. `qr-thesis.svg` points to
  nazareneway.com/thesis.html.
- The words follow `thesis/THESIS.md`. If the thesis changes, change the flyer
  to match and re-make the PDF and its picture.
- Its faces are Avenir Next and Avenir Next Condensed, which ship with macOS,
  so re-make the PDF on a Mac:

      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless \
        --no-pdf-header-footer --print-to-pdf=site/src/flyer-thesis.pdf print/thesis-flyer/flyer.html

- The pictures on the flyers page (`site/src/flyer-thumb.png`,
  `site/src/flyer-thesis-thumb.png`) are screenshots of the two flyers:

      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless \
        --hide-scrollbars --window-size=816,1056 --screenshot=site/src/flyer-thesis-thumb.png print/thesis-flyer/flyer.html
