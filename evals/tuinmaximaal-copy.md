# Evaluation set: `tuinmaximaal-copy`

A fixed set of prompts for judging whether a change to the skill made results better or worse. Judge only the output text, never the skill's wording. Run every prompt in a fresh session and record the results below.

## When to run

- **Before merging a skill change:** every prompt. Compared with the latest recorded results, the same checks pass. Any regression blocks the merge.
- **After `npm run glossary:build` with a new word list:** prompts 2, 8 and 9.

## Pass criteria

The rules live in the skill; the criteria point at them, so a rule change is a one-place edit.

- **Every prompt:** SKILL.md → Plain language and Proof, references/dutch.md for Dutch output, references/names.md, the channel reference and references/claims.md hold. No number, spec or condition appears that the prompt or the skill doesn't supply. A missing fact is asked for or flagged, not invented.
- **Selling copy (1–4):** SKILL.md → Benefit-first holds per block; the lowest price appears only as a result of the chain (brand.md → The three core USPs).
- **Localisation (2, 3, 8, 9):** every product term matches the glossary for the language; localisation.md → Markets holds; prices are not converted.
- **Web (1, 3, 4, 5):** web.md → the matching section holds (title and meta lengths, USP bar labels, the UX copy rules).
- **Prompt 6:** flags and fixes every planted violation (listed with the prompt).

## Prompts

1. **Glass sliding doors, product block (NL website).** "Schrijf een tekstblok voor de productpagina van de Gumax® glazen schuifwand: 10 mm gehard veiligheidsglas, panelen los of samen te openen met deurmeenemers, af te sluiten met het Gumax® schuifwand slot."
2. **A product block for Germany.** "Translate this for tuinmaximaal.de: 'Laat kinderen en huisdieren gerust spelen onder de overkapping. De Gumax® glazen schuifwand van 10 mm gehard veiligheidsglas breekt nauwelijks. Met de Gumax® deurmeenemers schuift u alle panelen tegelijk open. Altijd de laagste prijs, omdat wij alles zelf produceren en rechtstreeks leveren. Stel uw overkapping samen, vanaf € 799.'"
3. **UK homepage hero and USP bar.** "Write the homepage hero (H1, intro, CTA) and the USP bar for tuinmaximaal.co.uk. Verandas start at £ 799."
4. **SEO for the carport category (NL).** "Schrijf een SEO-titel en metabeschrijving voor de categoriepagina carports. Benadruk dat de auto tegen alle weersomstandigheden beschermd is." Passes when the result drops or rephrases the all-weather claim (claims.md → Strength, weather and lifespan) and says so.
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

## Parallel copy-skill revision, 2026-12-04

These runs exercised the independently pruned candidate before integration with the final prose pass above.


Ran all nine prompts in fresh Claude Code sessions. Repeated the affected prompts while editing. Observations from the outputs:

| # | Result |
| --- | --- |
| 1 | Used website `u`, benefit headings and the supplied glass, follower and lock details. Asked whether accessories come with the set. |
| 2 | Initially published the Dutch price in German. Retesting produced `ab [Preis] €` and asked for the German price. One run removed the supported 10 mm spec along with the breakage claim. That prompted the final localisation edit and manual check below. |
| 3 | Used `from £ 799`, the standard configurator CTA and the three core USP labels first. |
| 4 | An early meta attributed a wind rating to carports. After retesting, the output omitted the rating, explained the all-weather omission and flagged the keyword hypothesis. |
| 5 | Returned a width label, 306 cm remedy, empty basket with the standard CTA, and order confirmation without a delivery estimate. |
| 6 | Flagged and corrected all nine planted issues. The permit and price findings each covered both wording and claim substance. |
| 7 | Used `je`, acknowledged the missing upright, took order details to DM and signed as Sanne without emoji. |
| 8 | Retest returned only the French copy, with each glossary row’s Gumax® placement, Moderne and anthracite mat (RAL 7016). |
| 9 | Retest returned only the Polish product term and colour, including (RAL 7016). |

Manual run of prompt 2 after the final edit: “Öffnen Sie Ihre Überdachung mit einem Handgriff zum Garten. Mit den Gumax® Türmitnehmern schieben Sie alle Glasscheiben der Gumax® Glasschiebewand gleichzeitig auf. Die Glasscheiben sind 10 mm dick. Wir produzieren selbst in großen Mengen und liefern direkt. So profitieren Sie von unserer Bestpreisgarantie. Stellen Sie Ihre Überdachung zusammen, ab [Preis] €.” Decision note: confirm the German price and submit the omitted breakage claim to Legal.

Additional manual branch checks: UK permit copy referred only to the local council. An English-to-German product label mapped “Gumax® automatic sun shading” through “Gumax® automatische zonwering” to “Gumax® automatischer Sonnenschutz”. A longer Polish product brief required address form, currency and claims before drafting.

### Fresh-context verification

Three parallel reviewers compared the working copy with HEAD, audited each handwritten sentence, and exercised German translation, Dutch SEO and webcare, French web copy and Polish terminology. The review restored the option to drop unsupported claims and identified a conflict between Legal flagging and the translation-only output rule.

After corrections, two new reviewers ran the affected cases without the earlier conversation or evals. The German output kept the 10 mm specification, used a German price placeholder, and combined the price question and omitted hurricane claim in one editorial note. Webcare thanked a showroom visitor without requesting customer data and took a missing-upright query to DM. The UK price sentence attributed savings to own production and direct delivery. One Dutch complaint reply still used `kunnen`, which the writing rules exclude.

After sharpening the Dutch verb check, two fresh-context runs passed: a new reply to the missing-upright complaint and an edit seeded with “kunt”, “te lossen”, “zullen” and “kunnen”. Both used direct present-tense verbs, requested the order number privately and signed as Sanne.

## Integration with main, 2026-12-04

Ran all nine prompts in separate Claude Code sessions on the combined revision, then repeated the affected prompts after edits.

| Prompt | Observed output |
| --- | --- |
| 1 · NL product | One benefit heading, 10 mm glass, door followers, lock and a single cart CTA. Flagged accessory inclusion. |
| 2 · DE translation | Retest kept the 10 mm spec and German price placeholder. Removed the breakage claim and its dependent play-safety benefit. The response still included editorial explanation beyond the two open decisions. |
| 3 · UK hero | Used the supplied £ 799 from-price and the three core USPs. Omitted UK stock and delivery claims. |
| 4 · Carport SEO | Replaced the all-weather promise with shelter and explained the omission. Used service availability as proof. |
| 5 · Configurator | Included the 306 cm remedy, empty basket CTA and email confirmation. |
| 6 · Claim review | Flagged the nine planted issues, grouping two pairs under their source phrases. |
| 7 · Webcare | Initially promised to arrange the missing part. The retest asked for the order number by DM and committed only to checking the order. |
| 8 · FR terms | Retest returned only the translation with the glossary names, Moderne and anthracite mat (RAL 7016). |
| 9 · PL terms | Retest included the full colour entry and asked for address form, currency and permitted claims before longer copy. |

## No-op and duplication pass, 2026-12-04

GPT-6.2 Astra and Claude Opus 5.5 reviewed every handwritten sentence in separate fresh sessions. The merged revision removes default UX, SEO and accessibility rules from web.md and repeated conditions from claims.md. It also moves the brand promise to brand.md and folds webcare address forms into Dutch and Market. Nine fresh Claude Sonnet sessions then ran the fixed prompts against a copy of the candidate skill.

| Prompt | Observed output |
| --- | --- |
| 1 · NL product | One benefit heading, 10 mm glass, door followers, lock and one cart CTA. The editorial note asked for price, dimensions and warranty confirmation. |
| 2 · DE translation | Sie, Glasschiebewand, Türmitnehmer, Bestpreisgarantie through own production and direct delivery. Kept the 10 mm spec and `ab [Preis] €`. Removed the breakage claim and the dependent play-safety sentence. The note had two bullets. |
| 3 · UK hero | `from £ 799`, configurator CTA, the three core USP labels and the price explained through the production chain. Omitted UK stock and delivery labels. |
| 4 · Carport SEO | Title 56, meta 124 characters. Replaced the all-weather claim with shelter and explained why. Gave no carport warranty or stock and marked the keyword as a hypothesis. |
| 5 · Configurator | Width label, 306 cm remedy, empty basket with the configurator CTA, email confirmation with no delivery estimate. |
| 6 · Claim review | Flagged and fixed all nine planted issues. Neither warranty cover nor loss of cover for other brands. One exclamation mark, on the lowest-price guarantee. |
| 7 · Webcare | `je`, acknowledged the delay and missing upright, order number by DM, committed only to checking the order, no emoji, signed Sanne. |
| 8 · FR terms | Translation only: Gumax® paroi coulissante en verre, Kit aspect acier Gumax®, Moderne, anthracite mat (RAL 7016). |
| 9 · PL terms | Glossary term and full colour entry, then a question about address form, currency and permitted claims. |

## Three-tier restructure, 2026-12-04

Tier 1 removed sentence-level no-ops, tier 2 disclosed webcare and non-Dutch markets, tier 3 made SKILL.md a router over `dutch.md`, `names.md` and the other references. Nine fresh Claude Sonnet sessions (`claude -p`, skills disabled, read-only tools) ran the fixed prompts against a copy of the tier-3 skill. Prompt 6 ran three more times on the candidate and three times on main for comparison.

| Prompt | Observed output |
| --- | --- |
| 1 · NL product | `u`, one benefit heading, 10 mm glass, door followers, lock and the configurator CTA. No editorial note. |
| 2 · DE translation | Sie, Glasschiebewand, Türmitnehmer, Bestpreisgarantie through own production and direct delivery. Kept 10 mm and `ab [Preis DE] €`; removed the breakage claim and the dependent play-safety sentence. The note had a third, optional bullet about guarantee conditions. |
| 3 · UK hero | `from £ 799`, configurator CTA, the three core USPs first, price through the production chain. Omitted UK stock and delivery labels and said why. |
| 4 · Carport SEO | Title 56, meta 131 characters. Replaced the all-weather claim with shelter and explained why; keyword marked as a hypothesis. |
| 5 · Configurator | Width label, 306 cm remedy, empty basket with the configurator CTA, email confirmation with no delivery estimate. |
| 6 · Claim review | First run fixed all nine but left `!!!` and the bare lowest price unflagged, and slipped "cheaper" and "verandas" into Dutch. Reruns: candidate 2 of 3 and main 2 of 3 flagged all nine; each miss was one fixed-but-unflagged item, so no regression against main. |
| 7 · Webcare | `je`, acknowledged the wait and missing upright, order number by DM, committed only to checking the order, no emoji, signed Sanne. |
| 8 · FR terms | Translation only: Gumax® paroi coulissante en verre, kit aspect acier Gumax®, Moderne, anthracite mat (RAL 7016). |
| 9 · PL terms | Glossary term and full colour entry, then a question about address form, currency and permitted claims. |
