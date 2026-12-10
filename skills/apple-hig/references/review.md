# The Review job

1. Fix the **scope**: a site per page template (home, category, product, search, cart, each checkout step, content page), one representative URL each plus one edge case (a long name, an empty result); a tool per surface (each panel, popover, dialog, menu and sheet). Done when the scope and what was left out are written down.
2. Run the **evidence pass** on every in-scope surface with a browser tool (Chrome DevTools or Playwright):
   - Screenshots at the three widths, in each theme and each state (empty, loading, error, each panel or dialog open).
   - A keyboard pass through the main task: visible focus, logical order, focus leaves every widget it enters, Escape closes.
   - Text at 200 % at the phone width, and `prefers-reduced-motion` on.
   - Target sizes and accessible names from the accessibility tree.

   The pass gathers these items only: full WCAG audits and conversion assessments are their own skills' jobs. On a live site stay read-only: browse, search, open menus, trigger only harmless errors (an empty search, an invalid field); orders, accounts and form submits stay untouched. Without a browser the markup is the evidence, and the report says so. Done when every in-scope surface has evidence for each item.
3. Walk each surface. Done when every surface × principle pair is a finding or clean, and every element has its fate.
4. Write the **report**: the scope, the ranked findings, one line per surface naming the principles it meets cleanly, and the owner decisions in their own list. Done when every finding from the walk is in it and every in-scope surface has its line.
5. Fix only when the user asked for fixes or handed over working-tree code to fix or simplify. Apply directly any fix that keeps every function reachable in the same number of steps or fewer. A fix that removes a function, moves it further away or changes a flow's steps is an **owner decision**: apply it only once the user approves. Done when each applied fix, highest severity first, is checked against its finding with screenshots at the affected widths, and the project's own checks pass.
