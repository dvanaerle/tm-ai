# Building on a base

A **base** is an accepted prototype the user hands you, such as `pdp-cro-prototype-v14.html` or `pergola-configurator-v40.html`. The interview's first question: iterate on the base, or explore with it as one reference.

- **Iterate**, recommended when the user names a specific change: the next version is the base's v(N+1). Its structure stays; what the user asked for changes. One direction, no moodboard. Ask what stays from the base where you would otherwise ask what stays from the live page.
- **Explore**, recommended when the question is open: the base joins the references, and the moodboard and three directions run as usual.

Either way, rebuild the base as a variants file built with the skill's `scripts/new-prototype.mjs`. A base on an older theme (the Tailwind v3 CDN with a `tailwind.config` script) moves to `theme.css` and the blocks in that rebuild; the hand-over names what looks different after the move.
