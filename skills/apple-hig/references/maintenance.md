# Maintaining the skill

`source/` holds the HIG pages listed in `scripts/keep.txt`; line 1 of `source/_index.tsv` carries the crawl date. Run both commands from the skill folder.

1. **Refresh**: run `node scripts/crawl.mjs source` and act on what it prints. A kept page gone at Apple comes out of `keep.txt`, and the rules in `references/principles.md` that cite it are re-sourced or dropped. Done when the crawl exits 0.
2. **Check**: after every refresh or edit to `SKILL.md` or `references/`, run `node scripts/check-quotes.mjs`. Done when it reports every quote found in `source/`.
