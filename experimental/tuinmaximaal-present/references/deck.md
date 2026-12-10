# Deck: an argument as HTML slides

## Steps

1. **The question.** The brief's Question as the audience would ask it ("Waarom een nieuwe homepage?"). Done when it fits on one line and opens the cover.
2. **The storyline.** One slide per question the audience would ask, in the order of the deck's type:

   | Type | Storyline |
   |---|---|
   | Case study | question → proof, ending on the design |
   | Report | headline → what changed → why → next |
   | Pitch | idea → for whom → how it looks → plan and ask |

   The last slide answers the cover's question: the **bookend**. An ask slide only in a pitch; elsewhere the presenter asks out loud. Done when every slide has its question, its claim and its pattern beside it, its highlight is chosen, the highlights read in order form the throughline from cover to bookend, and the user has agreed the outline. Ten slides is plenty.
3. **The data file.** Every number on a slide or in its notes lives in `<dir>/data.json` with its source, period, n and caveat. Done when every planned number has an entry.
4. **Build.** Copy `assets/deck-source.html` to `<dir>/deck.src.html`; keep the shell, the cover and the pattern each slide needs, and apply the comment above each part you keep: the cover, the patterns, the logo, the type sizes and the charts carry their own rules there. Replace each `.ph` stand-in with its image ([images.md](images.md)). Run `node scripts/build-deck.mjs <dir>/deck.src.html --out <dir>/<name>-vN`. Done when its check reports 0 findings, no `.ph` is left, and you have looked at every `check/slide-N.png`.
5. **Review slide by slide** with the user: settle one slide, apply it, then the next; each round builds the next `-vN`. Done when the user has accepted every slide.

## Slide rules

Every slide follows these.

- **One focal point**: one diagram, chart or image, and up to about 30 words of visible text (labels in a diagram don't count).
- **The title is the claim**; a slide that only shows material in a report (posts, screens) takes a plain title, what it is. A key sentence only when it earns its place beside the title and the proof. The **highlight** marks at most one word per slide, the word that carries the claim, so the highlights read in order are the deck's **throughline**.
- **The design is shown itself**, with a direct link to each prototype. Variants go by letter or name; version numbers stay in file names.
- **Source label** on every data slide: source · period · n ("Hotjar · 11 nov – 1 dec · 3 weken, laagseizoen"). Notes: what the speaker says, one source line and the caveats.
- **Surfaces.** Argument slides are white; green fills only the ask; beige only as a container inside a pattern.
- **The pattern follows the claim**, each a slide in `deck-source.html`:

  | Claim | Pattern |
  |---|---|
  | This is the design | annotated design |
  | It happens in this order | rail (a real sequence only) |
  | Of these options, this one | option tree, or variants side by side for designs |
  | This option wins on what matters | comparison table |
  | We lose them here | bars, a journey with drop-off |
  | Where we stand; how it moved | headline chart, KPI cover |
  | Month by month | table with bars in the cells |
  | X holds up Y | dependency diagram |
