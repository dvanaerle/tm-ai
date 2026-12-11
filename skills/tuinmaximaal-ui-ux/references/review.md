# The Review job

1. **Scope**: one URL per page template the request covers (home, category, product, search, cart, each checkout step, content page) plus one edge case (a long German name, an empty result); for a prototype, each variant. Done when the scope and what was left out are written down.
2. **Evidence** for every page in scope, with a browser tool:
   - Screenshots at the three widths, in each state (empty, error, each drawer or dialog open).
   - A keyboard pass through the main task: visible focus, logical order, focus leaves every widget it enters, Escape closes.
   - Text at 200 % at 390 px, and `prefers-reduced-motion` on.
   - Target sizes and accessible names from the accessibility tree; `scripts/probe.js` injected and `probe()` called for the house style.

   On the live shop stay read-only: browse, search, open menus and trigger only harmless errors (an empty search, an invalid field); orders, accounts and form submits stay untouched. Given only a screenshot or markup, that is the evidence, and the report says so. Done when every page in scope has evidence for each item, or the report names what is missing.
3. **Walk** each page past the eight principles of [ux.md](ux.md) and DESIGN.md's rules, every element through the filter, then each flow end to end. Done when every page × principle pair is a finding or clean, and every element has its fate.
4. **Report**: the scope, the ranked findings, one line per page naming the principles it meets cleanly, the tensions, and the owner decisions in their own list. Done when every finding from the walk is in it and every page in scope has its line.
5. **Fix** only when the user asked for fixes or handed over code to fix. Apply directly a fix that keeps every function reachable in as many steps or fewer. A fix that removes a function, moves it further away or changes a flow's steps is an **owner decision**: apply it once the user approves. Done when each applied fix, highest severity first, is checked against its finding in screenshots at the affected widths.

## Findings

A Review and a Quick check report findings in one shape: pages, principle and sub-principle, what's wrong, evidence, rule, fix, severity.

- **What's wrong** says why it matters to the visitor, in the sub-principle's terms.
- **Rule**: the ux.md sub-principle, or the DESIGN.md rule, it breaks.
- **Fix**: one concrete change to behaviour or structure.
- **Severity**: **Blocks**, the main task fails or stalls for some visitors (no keyboard path, a target under 24 px, an error without a remedy); **Hinders**, it gets slower or more error-prone (too many visible choices, a confirmation where undo would do); **Polish**, craft or consistency only.
- Rank by severity, then by reach (pages or traffic touched). One problem on several pages is one finding that lists them.
