# Deck: an argument as HTML slides

## Steps

1. **The question.** The brief's Question as the audience would ask it ("Waarom een nieuwe homepage?"). Done when it fits on one line and opens the cover.
2. **The storyline.** One slide per question the audience would ask, in the order of the deck's type:

   | Type | Storyline |
   |---|---|
   | Case study | question → proof, ending on the design |
   | Report | headline → what changed → why → next |
   | Pitch | idea → for whom → how it looks → plan and ask |

   The last slide answers the cover's question: the **bookend**. An ask slide only in a pitch; elsewhere the presenter asks out loud. Done when every slide has its question beside it, its highlight is chosen, the highlights read in order form the throughline from cover to bookend, and the user has agreed the outline. Ten slides is plenty.
3. **The data file.** Every number on a slide or in its notes lives in `<dir>/data.json` with its source, period, n and caveat. Done when every planned number has an entry.
4. **Build.** Copy `assets/deck-source.html` to `<dir>/deck.src.html`; keep the shell, the cover and the pattern each slide needs. Run `node scripts/build-deck.mjs <dir>/deck.src.html --out <dir>/<name>-vN`. Done when its check reports 0 findings and you have looked at every `check/slide-N.png`.
5. **Review slide by slide** with the user: settle one slide, apply it, then the next; each round builds the next `-vN`. Done when the user has accepted every slide.

## Slide rules

- **Focal point.** One diagram, chart or image per slide, and up to about 30 words of visible text (labels in a diagram don't count). Every word **earns its place**: it tells the audience what they would miss without it.
- **The title is the claim**; a slide that only shows material in a report (posts, screens) takes a plain title, what it is. A key sentence only when it earns its place beside the title and the proof. The **highlight** marks at most one word per slide, the word that carries the claim, so the highlights read in order are the deck's **throughline**.
- **Spoken words.** Titles and labels say what the presenter would say in the room, about the subject itself rather than the slide. Variants go by letter or name; version numbers stay in file names.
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

- **Proof.** The focal point is the thing itself: the design (with a direct link to each prototype), the screen, the post, the chart. Proof that makes its point unaided stands alone, large, under a label of a few words; the annotated pattern's comment holds the rules for pins and their notes.
- **The cover is proof too**: it shows the subject of the answer, as the cover's comment lists it per deck type.
- **Charts.** Plot draws quantities from the data file; the patterns draw structure. One focus series in green (orange when it is the slide's point), the rest stone, at most three category colours (green, lighter green, brown). Labels sit on the marks themselves.
- **Source label** on every data slide: source · period · n ("Hotjar · 11 nov – 1 dec · 3 weken, laagseizoen"). Notes: what the speaker says, one source line and the caveats.
- **Claims match the proof.** "Pakt aan", not "lost op", for an effect nobody measured. A before/after proves an effect only when nothing else changed between them: a launch, a season or a tracking change breaks it.
- **Surfaces.** Argument slides are white; green fills only the ask; beige only as a container inside a pattern.
- **Design system.** Colours, type, shapes and the logo follow the web design skill's [DESIGN.md](../../tuinmaximaal-web-design/DESIGN.md). Slides keep the source's type sizes at 1920 × 1080: DESIGN.md's 28px cap is for screens. The logo appears on the cover and the ask only. The cover's source label gives subject · audience · date.
