# Share posts

Five images people can post, each in two sizes: a square for a Facebook or Instagram post and a tall one for a story. They are on the site at nazareneway.com/flyers.html.

Each one states something from the thesis (`thesis/THESIS.md`): the foundation, two cornerstones with their verse, the seven cornerstones, and "the way is what you do." Verses are King James, word for word from `christianity/Incoming/kjv/`.

To rebuild after a wording change:

    python3 print/share-posts/make.py site/src

That writes three sizes of each: `share-<n>-<name>.png` (square), `-story.png` (tall) and `-wide.png` (the link preview).

Each post also has a small page, `site/src/post-<n>-<name>.html`, whose link preview is the wide image. The Post button on a computer shares that page on Facebook. `page.html.tpl` here is the template those pages were made from. The site build copies every `share-*.png` and `post-*.html`. A new post needs its page and a card on `site/src/flyers.html`.
