# Share posts

Five images people can post, each in two sizes: a square for a Facebook or Instagram post and a tall one for a story. They are on the site at nazareneway.com/flyers.html.

Each one states something from the thesis (`thesis/THESIS.md`): the foundation, two cornerstones with their verse, the seven cornerstones, and "the way is what you do." Verses are King James, word for word from `christianity/Incoming/kjv/`.

To rebuild after a wording change:

    python3 print/share-posts/make.py site/src

That writes `share-<n>-<name>.png` and `share-<n>-<name>-story.png`. The site build copies every `share-*.png`. A new image also needs a card on `site/src/flyers.html`.
