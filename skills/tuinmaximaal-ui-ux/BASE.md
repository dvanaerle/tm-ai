# Building on a base

The interview's first question: iterate on the base, or explore with it as one reference.

- **Iterate**, recommended when the user names a specific change: the next version is the base's v(N+1), straight from the interview: its structure stays and only what the user asked for changes. Triage the base's contents instead of the live page's.
- **Explore**, recommended when the question is open: the moodboard runs with the base as one of the pages on its page board.

Either way, the first build rebuilds the base as a variants file for `scripts/new-prototype.mjs`. A base on an older theme (the Tailwind v3 CDN with a `tailwind.config` script) moves to `theme.css` and the blocks in that rebuild; what looks different after the move goes in the hand-over. Done when the rebuild's screenshot matches the base section for section, or each difference is in the hand-over.
