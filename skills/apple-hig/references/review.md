# The Review job

The user hands over an existing interface to audit or simplify. The result is a report; fixes follow only when step 5 allows them.

1. Fix the **scope**:
   - A site is reviewed per page template (home, category, product, search, cart, each checkout step, content page): one representative URL each, plus one edge case (a long name, an empty result).
   - A tool is reviewed per surface: each panel, popover, dialog, menu and sheet.
   - When the user names a page or flow, only that is in scope.

   Done when the scope list, and what was left out, is written down; it heads the report.
2. Run the **evidence pass** on every in-scope surface, with a browser tool (Chrome DevTools or Playwright):
   - Screenshots at 390, 820 and 1440 px wide, in each theme the project has, in each state (empty, loading, error, each panel or dialog open).
   - A keyboard walk through the main task: visible focus, a logical order, no trap, Escape closes.
   - Text zoomed to 200 % at 390 px: nothing clips or overlaps.
   - `prefers-reduced-motion` on: nothing is conveyed by motion alone.
   - Target sizes and accessible names from the accessibility tree. A full WCAG audit belongs to an accessibility skill; a conversion assessment belongs to the brand skill.

   On a live site the pass is read-only: browse, search, open menus, and trigger only harmless errors (an empty search, an invalid field); orders, accounts and form submits stay untouched. When no browser is available, the markup is the evidence and the report says so. Done when every in-scope surface has its evidence for each item.
3. Walk each surface past the eight principles, using `references/principles.md`, then run the simplicity filter element by element. Done when every in-scope surface × principle pair is a finding or clean.
4. Write the **report**: the scope, the findings ranked as in SKILL.md → Findings, one line per surface naming the principles it meets cleanly, and the owner decisions from step 5 in their own list.
5. Fix only when the user asked for fixes, or handed over code in the working tree to simplify or fix; otherwise the Review ends at the report.
   - Apply directly every fix that keeps every function reachable in the same number of steps or fewer: labels, states, targets, focus, feedback, undo, grouping, order.
   - A fix that removes a function, moves it further away (fate settings or out) or changes a flow's steps is an **owner decision**: list it with its principle, and apply it only once the user approves.
   - Work highest severity first. Done when each applied fix is checked against its finding with screenshots at the affected widths, and the project's own checks pass.
