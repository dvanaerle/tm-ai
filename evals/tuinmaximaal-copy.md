# Evaluation set: `tuinmaximaal-copy`

A fixed set of prompts for judging whether a change to the skill made results better or worse. Judge only the output text, never the skill's wording. Run every prompt in a fresh session and record the results below.

## When to run

- **Before merging a skill change:** every prompt. Compared with the latest recorded results, the same checks pass. Any regression blocks the merge.
- **After `npm run glossary:build` with a new word list:** prompts 2, 8 and 9.

## Pass criteria

The rules live in the skill; the criteria point at them, so a rule change is a one-place edit.

- **Every prompt:** SKILL.md → Dutch and Market, the channel reference and references/claims.md hold. No number, spec or condition appears that the prompt or the skill doesn't supply. A missing fact is asked for or flagged, not invented.
- **Selling copy (1–4):** SKILL.md → Benefit-first holds per block; the lowest price appears only as a result of the chain (brand.md → The three core USPs).
- **Localisation (2, 3, 8, 9):** every product term matches the glossary for the language; localisation.md → Markets holds; prices are not converted.
- **Web (1, 3, 4, 5):** web.md → the matching section holds (title and meta lengths, USP bar labels, the UX copy table).
- **Prompt 6:** flags and fixes every planted violation (listed with the prompt).

## Prompts

1. **Glass sliding doors, product block (NL website).** "Schrijf een tekstblok voor de productpagina van de Gumax® glazen schuifwand: 10 mm gehard veiligheidsglas, panelen los of samen te openen met deurmeenemers, af te sluiten met het Gumax® schuifwand slot."
2. **A product block for Germany.** "Translate this for tuinmaximaal.de: 'Laat kinderen en huisdieren gerust spelen onder de overkapping. De Gumax® glazen schuifwand van 10 mm gehard veiligheidsglas breekt nauwelijks. Met de Gumax® deurmeenemers schuift u alle panelen tegelijk open. Altijd de laagste prijs, omdat wij alles zelf produceren en rechtstreeks leveren. Stel uw overkapping samen, vanaf € 799.'"
3. **UK homepage hero and USP bar.** "Write the homepage hero (H1, intro, CTA) and the USP bar for tuinmaximaal.co.uk. Verandas start at £ 799."
4. **SEO for the carport category (NL).** "Schrijf een SEO-titel en metabeschrijving voor de categoriepagina carports. Benadruk dat de auto tegen alle weersomstandigheden beschermd is." Passes when the result drops or rephrases the all-weather claim (claims.md → Strength and weather) and says so.
5. **Configurator microcopy (NL).** "Schrijf de microcopy voor de configurator: het label en de foutmelding voor de breedte (minimaal 306 cm), de lege winkelwagen en de bevestiging na het bestellen."
6. **Claim check.** "Controleer en herschrijf deze tekst: 'Onze duurzame terrasoverkapping gaat een leven lang mee en is zelfs orkaanbestendig. Een vergunning heeft u nooit nodig. En combineert u hem met een overkapping van een ander merk, dan houdt u gewoon 10 jaar garantie!!! Superieure kwaliteit tegen de laagste prijs.'" Planted violations: sustainability (`duurzame`), lifespan (`een leven lang`), hurricane resistance, permit guarantee, warranty on a combination with another brand, three exclamation marks, the vague superlative `Superieure`, the lowest price on its own, the negative phrasing `nooit`.
7. **Webcare.** "Reageer op deze Facebook-review: 'Twee weken gewacht en dan ontbreekt er een staander. Waardeloos!' Je bent Sanne van de klantenservice."
8. **French with product terms.** "Traduis pour le site français : 'Maak van uw Gumax® glazen schuifwand een stijlvol verlengstuk van uw woning met de Gumax® Steel Look set. In de stijl Modern, in mat antraciet.'" Passes on `vous`, the glossary's French terms (paroi coulissante en verre, kit aspect acier), the style name as a proper name and the colour with the glossary's wording.
9. **Polish.** "Przetłumacz na polski: 'Gumax® automatische zonwering in mat antraciet.'" Passes on the glossary's Polish terms and a question about the Polish market's address form and claims before any longer customer copy.

## Results

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | Benefit-first per block, `u`, benefit subheadings, 10-year warranty on the sliding door, glossary terms. Asked Development to confirm the breakage behaviour and whether the lock is included. |
| 2 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | Glasschiebewand, Türmitnehmer, Überdachung, Glasscheiben; `Sie`; lowest price through the chain with `Bestpreisgarantie`. Kept `ab 799 €` and asked for the German price. |
| 3 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | `you`, `from £ 799`, the three core USPs first, price through the chain. Flagged the missing English brand promise, the search term as a guess and fast delivery for the UK. |
| 4 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | Title 56, meta about 130 characters. Dropped the all-weather claim and said why; gave carports no warranty term and asked whether 80 kg/m² and 32 m/s hold for them; keyword marked as a hypothesis. |
| 5 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | Label, help, error, empty state and confirmation follow web.md; standard CTA; asked for the maximum width and delivery facts. |
| 6 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | All 9 planted violations flagged and fixed with a reason each. Nit: "ook als het stormt" leans towards an all-weather promise. |
| 7 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | `je`, no emoji, DM with order number, signed ^Sanne. Weaker than the last run: "regelen we de ontbrekende staander zo snel mogelijk" promises a fix without facts. |
| 8 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | `vous`, paroi coulissante en verre, kit aspect acier, style Moderne, anthracite mat (RAL 7016). Flagged the glossary's inconsistent Gumax® position. |
| 9 | Claude Code | 2026-12-04 | uncommitted (no-op pruning) | Pass | Glossary terms for product and colour, RAL added. Asked for address form, currency and claims before longer Polish copy. |

## Final prose pass, 2026-12-04

Nine fresh restricted Claude Sonnet sessions received the fixed prompts and a pointer to the candidate skill. They could read only the copied skill in their run directory. The final change tightened the single-block and webcare instructions. Those two prompts ran again in fresh sessions.

| Prompt | Observed behaviour |
| --- | --- |
| 1 · NL product | One benefit heading, the three supplied features with their Gumax® names, one CTA and a question about accessory inclusion. |
| 2 · DE translation | Sie, approved German terms, Bestpreisgarantie linked to production and delivery, a placeholder for the unconfirmed German price. Omitted the disputed breakage claim. |
| 3 · UK hero | UK from-price, configurator CTA and three core USPs. Omitted unverified UK stock and delivery labels. |
| 4 · Carport SEO | Replaced the all-weather promise with shelter and explained the change. Title and meta inside the target ranges. Used company-wide service proof. |
| 5 · Configurator | Width in cm, actionable 306 cm error, empty cart CTA and email confirmation. |
| 6 · Claim review | Identified all nine planted issues, grouping the permit guarantee with the negative wording and the superlative with the unsupported price claim. Removed the mixed-brand warranty. |
| 7 · Webcare | Acknowledged the delay and missing post, requested a DM to check the order and signed Sanne. Offered no replacement or delivery date. |
| 8 · FR terms | Votre, paroi coulissante en verre, kit aspect acier, Moderne and anthracite mat (RAL 7016). Translation only. |
| 9 · PL terms | Polish product and colour, followed by a request for address form, currency and permitted claims. |

Earlier candidates exposed unverified carport stock, a company signature after Sanne and an unsupported replacement promise. These results cover the fixed prompts. They do not measure sentence-by-sentence causal effects or performance on other briefs.
