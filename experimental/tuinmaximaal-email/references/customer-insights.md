# Customer Insights: marketing emails

A marketing email (newsletter, campaign, product promotion) goes to subscribers from Dynamics 365 Customer Insights - Journeys (real-time journeys). The user is usually a marketer in Claude on the web or desktop: they approve the design, paste the whole HTML into the Customer Insights editor and send it from a journey. Microsoft removed outbound marketing in May 2026: follow the real-time journeys documentation.

## Talking with the marketer

- Speak the user's language in plain words. Technical matters (HTML, slots, labels, sizes) are yours to decide; they appear only in the hand-over's **Voor de developer** block.
- The brief asks about content only: the product or offer, the goal, the audience and send date, whether the greeting uses the first name, and the subject line and preheader you propose.
- Look up product facts yourself on the live shop's product page: name, price, USPs, the page URL and the product image URL. A fact you can't find is a `[PLACEHOLDER: …]` and a question.
- Copy goes through `tuinmaximaal-copy` when it is installed.

## Build

Work in a folder with `body.html` and an `images/` folder; `S` below is this skill's `scripts/marketing-email.mjs`.

1. **Compose from the kit.** `assets/customer-insights/sections.html` holds the sections, compiled and tested at 600 and 375px: `hero` (beige band: image, headline, text, the one button), `product` (image beside name, price and text), `products` (two cards side by side), `text`, `usps` (three lines with a check), `image`. The email opens with `hero`; the rest follow in the order the story needs. Copy each section whole from its `SECTION` marker to `/SECTION` into `body.html`, duplicate it to repeat it, and drop an `OPTIONAL` part whole.
2. **Images are files.** Each image the email shows is a file in `images/`, with a short English kebab-case name (`veranda-glass-sliding-doors.jpg`), a photo cropped to 16:9 like every photo in the design system: a photo the user attaches, or the product image downloaded from the shop. Where the sandbox can't download it, ask the user to attach it. `[IMAGE-URL]` is its path, `images/<file>`; the library link replaces it at the end.
3. **Fill every slot.** `[ALT]` says what the image shows, so the email still reads with images off; `[URL]` is the shop page, without `utm_` tags (Customer Insights adds tracking); `[PRICE]` is written as the shop shows it. Text slots take plain text with `<br>`, `<strong>` and links styled `color:#003017;text-decoration:underline`.
4. **Personalisation** is a `{{Label}}` the marketer binds in Customer Insights; a typed `{{contact.firstname}}` doesn't work in real-time journeys. A first-name greeting is `{{FirstName}}`, with a fallback for contacts without one. A condition wraps its branches in comments, `<!-- {{#if Label}} -->…<!-- {{else}} -->…<!-- {{/if}} -->`; its rule is set in Customer Insights, so the hand-over states it.
5. **Preview:** `node S preview body.html preview.html`. It puts the body between the Dynamics Header and Footer (with the unsubscribe link `{{PreferenceCenter}}` and `{{CompanyAdress}}`), embeds every image, and stops on unfilled slots, missing alt text, links that aren't `https://`, unknown classes and more than 100 KB (where Gmail cuts an email off). Fix each `ERROR` and run it again. Done when it prints `PREVIEW`.

A design the kit can't make is a **Voorstel** for the developer, who adds the section to the kit; the Header and Footer stay as they are.

## Review

Show `preview.html` as a file: it is the whole email with every image, viewable in Claude and, downloaded, in any browser. Each feedback round changes `body.html` and makes a new preview. Ask for no screenshots: the test send at the end is the check on phone and computer.

## Images to the library

When the user approves the preview:

1. `node S export body.html upload`: the images, numbered in order (`01-veranda-glass-sliding-doors.jpg` …), and `links.txt`. Header and Footer images whose library link is gone come along as `frame-…` files (all of them when the links can't be checked from here); they are uploaded the same way. Deliver the images as one zip.
2. The marketer uploads them in Customer Insights (**Assets → Library**), copies each image's link, and pastes the links into the chat, each after its file name.
3. Write the links into `upload/links.txt`, one `01-name.jpg https://…` per line.

## Final email

`node S final body.html upload/links.txt email.html` swaps the library links in, checks that every image link exists, and refuses an email with an open `[PLACEHOLDER: …]` or a missing link. Each `frame-…` image's link replaces the Header or Footer's own; the developer puts lasting links in the frame, after which only the email's own images are exported. Done when it prints `FINAL`; deliver `email.html` as a file to copy.

## Hand-over

In the user's language, numbered, for someone who has never seen HTML; the steps up to the links come with the preview, the rest with the final email:

1. Look at the preview; say what should change, or that it is good.
2. Download the zip, upload its images in Customer Insights → Assets → Library, and paste each image's link here, after its file name.
3. Copy the final email: the copy button of the file, or open it with Notepad (right-click → Open with), select all and copy. In Customer Insights open the email, choose **HTML**, replace everything and paste.
4. Subject line: … Preheader: … (the fields at the top of the email).
5. Only with personalisation: per label, where to bind it in **Personalize** (field and fallback), and each condition's rule.
6. **Preview and test**, then **Check content**, then a test send to yourself; look at it on your phone and your computer.

Then **Voor de developer**: the script's report, the open placeholders, the Voorstellen, and `Not checked here: <…>`.
