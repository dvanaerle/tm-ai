# The design principles in practice

The current HIG's rules that put each design principle into practice, chosen because they hold for any design system: none prescribes Apple's fonts, colours or components. Each rule is Apple's own headline, quoted, with its page in `source/`; the text after the colon says how it lands in a responsive web project, and a web note labels a point Apple's text doesn't make. Read "app" as the site or tool.

## Purpose: "Make something meaningful."

- "At every stage of development, ask what your product is for and whether the design serves that purpose." (`design-principles`)
- "Keep focused." (`design-principles`): the most important tasks get the best place and the most care; the rest stays secondary or out.
- "Consider each screen's purpose" (`writing`): put the most important information first; if a screen carries more than one idea, split it across steps.
- "Aim to provide default settings that give the best experience to the largest number of people." (`settings`): most people should never need to change anything.

## Agency: "Let people do things their own way."

- "Present content modally only when there's a clear benefit." (`modality`): critical information, confirming the last action, a short scoped task, or deep focus. Everything else stays inline, in a popover or in a side panel.
- "Aim to keep modal tasks simple, short, and streamlined." "Take care to avoid creating a modal experience that feels like an app within your app." (`modality`): no navigation inside a dialog.
- "Always give people an obvious way to dismiss a modal view." (`modality`): a visible close or cancel, plus Escape. "When necessary, help people avoid data loss by getting confirmation before closing a modal view." "Let people dismiss a modal view before presenting another one."
- "Let people undo multiple times." "Show the results of an undo or redo." "Help people predict the results of undo and redo as much as possible." (`undo-and-redo`): name it ("Undo Move"), and reveal or highlight what changed when it happened out of view.
- "Provide undo and redo buttons only when necessary." (`undo-and-redo`): on touch there is no keyboard shortcut, so a visible undo is usually necessary there.
- "Warn people when they initiate a task that can cause data loss that's unexpected and irreversible." (`feedback`): only then. When people delete what they chose to delete, offer undo instead of a confirmation: "Avoid displaying alerts for common, undoable actions, even when they're destructive." (`alerts`)
- "Prefer letting people undo a drag-and-drop operation." (`drag-and-drop`): a dropped item goes back where it came from.
- "Let people do other things in your app or game while they wait for content to load." (`loading`)
- Onboarding: "Ideally, people can understand your app or game simply by experiencing it, but if onboarding is necessary, design a flow that's fast, fun, and optional." "Teach through interactivity." "Consider providing a collection of context-specific tips instead of a single onboarding flow." "Postpone nonessential setup flows or customization steps." (`onboarding`)

## Responsibility: "Act in people's best interest."

- "Be fully transparent about what your product does and why." (`design-principles`): an action's label says what it will do; anything that happens out of sight is reported.
- "Only collect what your product needs to function" (`design-principles`); "Get information from the system whenever possible." (`entering-data`): ask for nothing the site can know or derive.
- "Request permission only when your app clearly needs access to the data or resource." "Avoid requesting permission at launch unless the data or resource is required for your app to function." (`privacy`): ask for location, notifications or the clipboard from the action that needs it, at the moment it needs it.
- "Take privacy into consideration before displaying search history." (`searching`)

## Familiarity: "Build on what people know."

- "Keep visuals and interactions consistent" (`design-principles`): one look and one behaviour per kind of element, across every page and width.
- "Build language patterns." "Adopt capitalization rules that align with your app's style, then apply them consistently." "Give clear guidance and use consistent language throughout processes with multiple steps." (`writing`): one word per concept, one casing per element type, the same step labels throughout a flow.
- "Write for how people use each device." (`writing`): "tap" on touch, "click" with a pointer; neutral verbs ("choose", "select") where both apply.
- "Consider integrating status feedback into your interface." (`feedback`): status sits next to what it describes, not in a message people have to catch.
- "Use alerts to deliver critical — and ideally actionable — information." (`feedback`); "Use alerts sparingly." "Avoid using an alert merely to provide information." (`alerts`): information that needs no decision goes inline, next to what it's about.
- "When it makes sense, confirm that a significant action or task has completed." (`feedback`): "people typically expect their action or task to succeed, they only need to know when it doesn't."
- "Show people when a command can't be carried out and help them understand why." (`feedback`): a disabled control says why; a rejected action says what to do instead.
- "Show people whether a destination can accept dragged content." "When people drop an item on an invalid destination, or when dropping fails, provide visual feedback." (`drag-and-drop`)
- "Show something as soon as possible." "Clearly communicate that content is loading and how long it might take to complete." (`loading`): "The best content-loading experience finishes before people become aware of it."
- "If search is important, give it a primary position in your app or view." "Clearly display the current scope of a search." "Provide suggestions to make searching easier." (`searching`)

## Flexibility: "Adapt to diverse contexts and needs."

- "Design a layout that adapts gracefully and consistently." "Keep functionality the same as size classes change" (`layout`): every function exists at every width; only how much shows at once changes.
- "Determine layout based on size classes, not device type or orientation." "Consider all possible combinations of size classes." (`layout`): break on available width (container or media queries), never on device detection; check narrow and wide, short and tall.
- "Be prepared for text-size changes." (`layout`); "Support larger text sizes." (`accessibility`): "give people the option to enlarge text by at least 200 percent". Rows grow and text wraps; nothing clips or overlaps at 200 % zoom.
- "Strive to meet color contrast minimum standards." (`accessibility`): 4.5:1 for body text, 3:1 for large or bold text, in every theme the site offers.
- "Convey information with more than color alone." (`accessibility`): pair colour with text, an icon or a shape.
- "Offer sufficiently sized controls." "Consider spacing between controls as important as size." (`accessibility`): 44×44 px targets where touch is possible, 28×28 px for pointer-only controls; never below 24×24 px (WCAG 2.2). About 12 px of space around bordered controls, about 24 px around borderless ones.
- "Offer alternatives to gestures." "Support simple gestures for common interactions." (`accessibility`); "Offer alternative ways to accomplish drag-and-drop actions." (`drag-and-drop`): every drag, swipe, pinch or long press has a button, menu item or keyboard path; hover is never the only way to reveal something.
- "Let people use the keyboard alone to navigate and interact with your app." (`accessibility`): visible focus and a logical tab order.
- "Respect standard keyboard shortcuts." "Define custom keyboard shortcuts for only the most frequently used app-specific commands." (`keyboards`): the browser's and the operating system's shortcuts keep their meaning; the site's own shortcuts cover only its most frequent commands.
- "Minimize use of time-boxed interface elements." (`accessibility`): messages that matter stay until dismissed and pause on hover or focus.
- "Provide alternative labels for all key interface elements." "Describe meaningful images." "Exclude purely decorative images from VoiceOver." (`voiceover`): accessible names, `alt` text, `alt=""` for decoration.
- "Use titles and headings to help people navigate your information hierarchy." "Specify how elements are grouped, ordered, or linked." "Inform VoiceOver when visible content or layout changes occur." (`voiceover`): a unique page title, a real heading outline, reading order equal to DOM order, live regions for updates.
- "Write for everyone." (`writing`): "Choose simple, plain language and write with accessibility and localization in mind, avoiding jargon and gendered terminology."

## Simplicity: "Be clear and direct."

- "Order content by relative importance." "Align elements to make them easier to scan, and use indentation to convey hierarchy." "Group related items to clearly express related information or functions." (`layout`): the most important near the top and leading side; group with space first, a container or line only when space isn't enough.
- "Use progressive disclosure to make layouts cleaner and easier to interact with." (`layout`): the common choices visible, the rest one step away in a menu, disclosure or panel.
- "Differentiate controls from content." (`layout`): web note: Apple's text under this rule is about its own Liquid Glass material; on the web, controls look and behave visibly differently from content, and the design system decides how.
- "Be clear." (`writing`): "Check each word to be sure it needs to be there. If you can use fewer words, do so."
- "Be action oriented." (`writing`): buttons and links start with a verb and say what happens; no "Click here".
- "Use possessive pronouns sparingly." (`writing`): "Favorites", not "Your Favorites"; "Unable to load content", not "We're having trouble…".
- "Provide clear next steps on any blank screens." (`writing`): an empty state is one line and the action that fills it.
- "Write clear error messages." "Show hints in text fields." (`writing`): next to the problem, without blame, saying how to fix it.
- "Minimize the number of settings you offer." "When possible, prefer letting people modify task-specific options without going to your settings area." "Respect people's systemwide settings and avoid including redundant versions of them in your custom settings area." (`settings`): view options live in the view; follow the system's theme, motion and text-size settings instead of copying them.
- "When possible, offer choices instead of requiring text entry." "Be clear about the data you need." "Dynamically validate field values." (`entering-data`): prefill sensible defaults, validate as people go, make required fields obvious before they submit.
- "Avoid bloating your help content by explaining how standard components or patterns work." (`offering-help`): "If you need a lot of text to describe a control, consider simplifying your interface design."
- Tooltips: "Describe only the control that people indicate interest in." "Explain the action or task the control initiates." "In general, avoid repeating a control's name in its tooltip." "Be brief." (`offering-help`): at most 60–75 characters.

## Craft: "Care about every detail."

- "Add motion purposefully, supporting the experience without overshadowing it." (`motion`): "Don't add motion for the sake of adding motion."
- "Make motion optional." (`motion`): nothing is conveyed by motion alone; honour `prefers-reduced-motion`.
- "Aim for brevity and precision in feedback animations." "In apps, generally avoid adding motion to UI interactions that occur frequently." "Let people cancel motion." (`motion`): input never waits for an animation.
- "Be cautious with fast-moving and blinking animations." (`accessibility`)
- "Preview your app on multiple devices, using different size classes, localizations, and text sizes." (`layout`): check every page at phone, tablet and desktop width, with the longest translation and with enlarged text.

## Delight: "Make it human."

- "Identify the emotion you want to inspire." (`design-principles`): name it for the project (a shop: confident and inviting; a work tool: calm and quick) and let it shape tone and motion.
- "Create defining moments." (`design-principles`): "From a simple button press to an error message", each moment can carry the product's character.
- "Don't mistake delight for decoration." (`design-principles`): delight never slows the task down.
- "Match your tone to the context." (`writing`): direct when something went wrong, light when something succeeded; no "oops".
- "Strive for realistic feedback motion that follows people's gestures and expectations." (`motion`): what slides in slides back out the same way.
