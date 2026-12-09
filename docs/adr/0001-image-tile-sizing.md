# Size image tiles by container width

The homepage used viewport breakpoints for tile padding. In a two-column layout, a 350px tile received 32px of padding because the viewport had reached the medium breakpoint.

Use the tile as the query container for padding and heading size in the image-tile component stylesheet and its embedded copy in the prototype theme. This lets a narrow tile keep compact spacing alongside a wider tile on the same page.
