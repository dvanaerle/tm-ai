# UX principles

Eight principles, each a headline over its sub-principles; under each sub-principle, what it asks of a Tuinmaximaal page. They are tools for weighing competing priorities, not a checklist with one right answer: name the principles pulling each way, then choose. The simplicity filter and the floors are in [SKILL.md](../SKILL.md); the look is DESIGN.md's.

## Purpose: make something meaningful

Find what matters most to the visitors and make that great.

- **Create value.** The page's job fits in one sentence, and every section serves it. One idea per section: a second idea gets its own section or page.
- **Keep focused.** The filter's step 1: rank the page's jobs by how visitors want to use it, make the main one great, and cut what serves none.
- **Find new ways to solve the problem.** Before reusing the shop's habit, see how other sectors solve the same job; the moodboard's references and wildcard do this. Name what sets this design apart.

## Agency: let visitors do things their own way

Visitors act freely, know what is happening and recover from mistakes.

- **Stay out of the way.** Take visitors straight to the product, the choice or the answer. Content stays inline, in a disclosure or in a drawer; a dialog holds only a short, scoped task or a confirmation that matters, finished or cancelled where it opened. Browsing goes on while something loads. Forms prefill sensible defaults, offer choices before typing, validate each field as it is left and mark required fields up front.
- **Give people the freedom to explore.** Every flow, a configurator or checkout included, can be left and picked up again. Every overlay closes with a visible close button and Escape. The browser's Back returns to the previous state, and a view worth sharing or returning to (filters, sort, an open tab) lives in the URL.
- **Help people recover from mistakes.** Undo over confirmation: removing a cart line or clearing filters offers undo; a confirmation guards only unexpected, irreversible loss, such as leaving a filled-in form. An error sits next to its field and says how to fix it.

## Responsibility: act in the visitor's best interest

Trust comes from safety, privacy and being open about what the shop does.

- **Be fully transparent about what the page does and why.** A button says what it will do. Price, delivery costs and delivery time show before the visitor commits. Location or notifications are asked for from the action that needs them, at that moment.
- **Keep people's information safe.** Ask only what the order needs, and say why where it isn't obvious (a phone number for the delivery driver). Derive what the shop can: the street from the postcode and house number.

## Familiarity: build on what visitors know

Established web-shop patterns, applied the same way everywhere, make visitors feel at home.

- **Use concepts that people know.** The logo leads home, search and cart sit in the header, form controls are native, links look like links, and the browser's shortcuts keep working.
- **Keep visuals and interactions consistent.** The filter's step 5: one pattern per job across the shop, one word per concept, the same step labels throughout a flow.
- **Provide clear feedback.** Status sits next to what it describes: "added" at the cart button, stock at the chosen option. Visitors expect success, so confirm only what matters (an order placed, a quote requested) and always report a failure. A disabled control says why. Something shows at once, and loading says what it is waiting for.

## Flexibility: adapt to every visitor and screen

The more visitors, devices and ways of interacting the design allows for, the more visitors feel welcome.

- **Design for everyone.** The floors, from the start. Information never rides on colour alone; motion is optional (`prefers-reduced-motion`); a message that matters stays until dismissed and pauses on hover or focus; decorative images take `alt=""`; the page has a real heading outline, and updates reach screen readers through a live region.
- **Preserve a person's context.** Every function exists at every width; only how much shows at once changes. Check **the three widths**, 390, 820 and 1440 px. Crossing a width keeps the scroll position, the entered input and what is open; controls keep their places; what slides in slides out the same way.
- **Consider a variety of input methods.** Touch, mouse and keyboard reach every action: what hover reveals, focus and a tap reveal too; every swipe has a button. A control's accessible name starts with its visible label, so a voice user can say what they see.
- **Approach every platform with intention.** Each of the three widths gets the same care, with the longest translation in place.

## Simplicity: be clear and direct

Every element earns its place; a page that is logically ordered and easy to move through gets things done.

- **Include just what's necessary.** The filter's fate. A control that needs a paragraph of help is a control to simplify.
- **Be concise.** The filter's step 3. An empty state is one line and the action that fills it.
- **Establish hierarchy.** The filter's step 4. The most important comes first; related items group together; controls look and behave differently from content; where visitors search, search is prominent and shows its scope. Visitors always see where they are and what comes next.

## Craft: care about every detail

The details show visitors how much the shop cares.

- **Quality sets the tone.** Every decision is deliberate. Input takes effect at once, mid-animation too; frequent interactions carry little motion.
- **Experiment and iterate.** The variants and each next `-vN`; discard what doesn't work rather than patch it.
- **Maintain your craft.** A native element where one does the job (`<dialog>`, popover, `<details>`, a native form control) over a hand-built widget.

## Delight: make it human

Visitors remember how the shop made them feel.

- **Identify the emotion you want to inspire.** The brief's mood, *calm* by default.
- **Create defining moments.** A few moments carry character (the price box, a success, an empty result); the rest stays plain.
- **Don't mistake delight for decoration.** Delight runs at the task's pace: a flourish that slows the task is out.
- **Consider the whole.** Walk the main task end to end, from landing to confirmation: delight is the sum of every step.
