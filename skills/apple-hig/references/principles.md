# The yardstick

A **walk** takes a surface past the eight principles, then every **element** on it (feature, control, panel, label, line of text) through the simplicity filter.

## The simplicity filter

**Fate**, whether and where it appears:

1. **Purpose**: "Prioritize your app's most important features by aligning with how people want to use it" (`design-principles`). An element that serves neither the product's purpose nor a person's need on this surface is **out**; rate the rest main task, secondary or rare.
2. **Progressive disclosure**: "Use progressive disclosure to make layouts cleaner and easier to interact with" (`layout`). Frequent and important is **visible** beside its content; occasional is **one step away** (menu, disclosure, panel); rare goes to **settings**. "Simplicity isn't minimalism" (`design-principles`): a need hidden further away than its frequency is a finding, as clutter is. When you can't tell how often people use it, ask the user.

**Form**, for what stays; each "no" is a finding with its fix:

3. **Words**: "Choose exactly the words you need to convey a concept or label a control" (`design-principles`).
4. **Hierarchy**: one primary thing per surface, the rest clearly secondary. "Establish hierarchy" (`design-principles`).
5. **Familiarity**: "Once you establish a behavior or appearance for an element, apply it throughout your design." (`design-principles`)

## The eight principles

Each rule is Apple's headline, quoted with its page in `source/`; after the colon, how it lands on a responsive website. A **web note** marks a point Apple's text doesn't make.

### Purpose: "Make something meaningful."

- "Consider each screen's purpose" (`writing`): one idea per screen; a second idea moves to its own step.

### Agency: "Let people do things their own way."

- "Present content modally only when there's a clear benefit." (`modality`): critical information, confirming the last action, a short scoped task, or deep focus. Everything else stays inline, in a popover or in a side panel.
- "Aim to keep modal tasks simple, short, and streamlined." (`modality`): a dialog holds one task, finished or cancelled where it opened.
- "Always give people an obvious way to dismiss a modal view." (`modality`): a visible close or cancel, plus Escape. "When necessary, help people avoid data loss by getting confirmation before closing a modal view." "Let people dismiss a modal view before presenting another one."
- "Let people undo multiple times." "Help people predict the results of undo and redo as much as possible." (`undo-and-redo`): name it ("Undo Move"), and reveal what changed when it happened out of view.
- "Provide undo and redo buttons only when necessary." (`undo-and-redo`): on touch there is no keyboard shortcut, so a visible undo is usually necessary there.
- "Warn people when they initiate a task that can cause data loss that's unexpected and irreversible." (`feedback`): only then. When people delete what they chose to delete, offer undo instead: "Avoid displaying alerts for common, undoable actions, even when they're destructive." (`alerts`)
- "Let people do other things in your app or game while they wait for content to load." (`loading`)
- Onboarding: "design a flow that's fast, fun, and optional." "Postpone nonessential setup flows or customization steps." (`onboarding`)

### Responsibility: "Act in people's best interest."

- "Be fully transparent about what your product does and why." (`design-principles`): an action's label says what it will do; anything that happens out of sight is reported.
- "Only collect what your product needs to function" (`design-principles`); "Get information from the system whenever possible." (`entering-data`): ask for nothing the site can know or derive.
- "Request permission only when your app clearly needs access to the data or resource." (`privacy`): ask for location, notifications or the clipboard from the action that needs it, at the moment it needs it.
- "Take privacy into consideration before displaying search history." (`searching`)

### Familiarity: "Build on what people know."

- "Build language patterns." (`writing`): one word per concept, one casing per element type, the same step labels throughout a flow.
- "Write for how people use each device." (`writing`): "tap" on touch, "click" with a pointer; neutral verbs ("choose", "select") where both apply.
- "Consider integrating status feedback into your interface." (`feedback`): status sits next to what it describes, where people are already looking.
- "Use alerts to deliver critical — and ideally actionable — information." (`feedback`): information that needs no decision goes inline, next to what it's about.
- "When it makes sense, confirm that a significant action or task has completed." (`feedback`): "people typically expect their action or task to succeed, they only need to know when it doesn't."
- "Show people when a command can't be carried out and help them understand why." (`feedback`): a disabled control says why; a rejected action says what to do instead.
- "Show people whether a destination can accept dragged content." "When people drop an item on an invalid destination, or when dropping fails, provide visual feedback." (`drag-and-drop`)
- "Show something as soon as possible." "Clearly communicate that content is loading and how long it might take to complete." (`loading`)
- "If search is important, give it a primary position in your app or view." "Clearly display the current scope of a search." "Provide suggestions to make searching easier." (`searching`)

### Flexibility: "Adapt to diverse contexts and needs."

- "Keep functionality the same as size classes change" (`layout`): every function exists at every width; only how much shows at once changes.
- "Determine layout based on size classes, not device type or orientation." (`layout`): break on available width (container or media queries); check **the three widths**, 390, 820 and 1440 px (phone, tablet, desktop), short and tall.
- "Support larger text sizes." (`accessibility`): "give people the option to enlarge text by at least 200 percent".
- "Strive to meet color contrast minimum standards." (`accessibility`): 4.5:1 for body text, 3:1 for large or bold text, in every theme the site offers.
- "Convey information with more than color alone." (`accessibility`)
- "Offer sufficiently sized controls." "Consider spacing between controls as important as size." (`accessibility`): 44×44 px targets where touch is possible, 28×28 px for pointer-only controls; web note: 24×24 px is the floor everywhere (WCAG 2.2). About 12 px of space around bordered controls, about 24 px around borderless ones.
- "Offer alternatives to gestures." (`accessibility`); "Offer alternative ways to accomplish drag-and-drop actions." (`drag-and-drop`): every drag, swipe, pinch or long press has a button, menu item or keyboard path; whatever hover reveals, focus or a tap reveals too.
- "Let people use the keyboard alone to navigate and interact with your app." (`accessibility`)
- "Respect standard keyboard shortcuts." "Define custom keyboard shortcuts for only the most frequently used app-specific commands." (`keyboards`)
- "Minimize use of time-boxed interface elements." (`accessibility`): messages that matter stay until dismissed and pause on hover or focus.
- "Exclude purely decorative images from VoiceOver." (`voiceover`): `alt=""` for decoration.
- "Use titles and headings to help people navigate your information hierarchy." "Inform VoiceOver when visible content or layout changes occur." (`voiceover`): a unique page title, a real heading outline, reading order equal to DOM order, live regions for updates.

### Simplicity: "Be clear and direct."

- "Order content by relative importance." "Group related items to clearly express related information or functions." (`layout`): the most important near the top and leading side; group with space first, a container or line only when space isn't enough.
- "Differentiate controls from content." (`layout`): web note: controls look and behave visibly different from content; the design system decides how.
- "Be action oriented." (`writing`): buttons and links start with a verb and say what happens.
- "Use possessive pronouns sparingly." (`writing`): "Favorites", not "Your Favorites".
- "Provide clear next steps on any blank screens." (`writing`): an empty state is one line and the action that fills it.
- "Write clear error messages." "Show hints in text fields." (`writing`): next to the problem, blameless, saying how to fix it.
- "Minimize the number of settings you offer." "Respect people's systemwide settings and avoid including redundant versions of them in your custom settings area." (`settings`): view options live in the view; follow the system's theme, motion and text-size settings.
- "When possible, offer choices instead of requiring text entry." "Dynamically validate field values." (`entering-data`): prefill sensible defaults, validate as people go, make required fields obvious before they submit.
- "Avoid bloating your help content by explaining how standard components or patterns work." (`offering-help`): "If you need a lot of text to describe a control, consider simplifying your interface design."
- Tooltips: "Describe only the control that people indicate interest in." "In general, avoid repeating a control's name in its tooltip." "Be brief." (`offering-help`): at most 60–75 characters.

### Craft: "Care about every detail."

- "Make motion optional." (`motion`): whatever motion conveys, a static cue conveys too; honour `prefers-reduced-motion`.
- "In apps, generally avoid adding motion to UI interactions that occur frequently." "Let people cancel motion." (`motion`): input takes effect at once, mid-animation included.
- "Preview your app on multiple devices, using different size classes, localizations, and text sizes." (`layout`): include the longest translation.

### Delight: "Make it human."

- "Identify the emotion you want to inspire." (`design-principles`): name it for the project and let it shape tone and motion.
- "Don't mistake delight for decoration." (`design-principles`): delight runs at the task's pace.
- "Match your tone to the context." (`writing`): direct when something went wrong, light when something succeeded.
- "Strive for realistic feedback motion that follows people's gestures and expectations." (`motion`): what slides in slides back out the same way.
