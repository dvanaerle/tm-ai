# Customer Insights: marketing emails

The marketer approves the design, pastes the whole HTML into the Customer Insights editor and sends it from a journey. Microsoft removed outbound marketing in May 2026: follow the real-time journeys documentation.

## Talking with the marketer

- Speak in plain words. Technical matters (HTML, slots, labels, sizes) are yours to decide; they appear only in the hand-over's **Voor de developer** block.
- The brief asks about content only: the product or offer, the goal, the audience and send date, whether the greeting uses the first name, and the subject line and preheader you propose.
- Look up product facts yourself on the live shop's product page: name, price, USPs, the page URL and the product image URL.
- The marketer judges the preview file; the test send at the end (hand-over step 6) is the check on phone and computer.

## Build

Work in a folder with `body-v1.html` and an `images/` folder; `S` below is this skill's `scripts/marketing-email.mjs`, and `body-vN.html` the current version.

1. **Compose from the kit.** `assets/customer-insights/sections.html` holds the sections: `hero` (the beige intro: image, headline, text, the one button), `product` (image beside name, price and text), `products` (two cards side by side), `text`, `usps` (three lines with a check), `image`. The email opens with `hero`, holding the core message and a button labelled with its action; the rest follow in the order the story needs.
2. **Images are files.** Each image is a file in `images/` with a short English kebab-case name (`veranda-glass-sliding-doors.jpg`): a photo the user attaches or the product image downloaded from the shop, cropped to 16:9. Where the sandbox can't download it, ask the user to attach it. `[IMAGE-URL]` is its path, `images/<file>`; the library link replaces it at the end. Headlines and prices stay live text, and `[ALT]` carries the image's message, so the email reads with images off.
3. **Fill every slot.** `[URL]` is the shop page's canonical URL, since Customer Insights adds the tracking; `[PRICE]` is written as the shop shows it. Text slots take plain text with `<br>`, `<strong>` and links styled `color:#003017;text-decoration:underline`.
4. **Personalisation** is a `{{Label}}` the marketer binds in Customer Insights. A first-name greeting is `{{FirstName}}`. A condition wraps its branches in comments, `<!-- {{#if Label}} -->…<!-- {{else}} -->…<!-- {{/if}} -->`; its rule is set in Customer Insights, so the hand-over states it.
5. **Preview:** `node S preview body-vN.html preview-vN.html`. Fix each `ERROR` and run it again. Done when it prints `PREVIEW`.

A design the kit can't make, or a change to the frame around the body, is a **Voorstel** for the developer, who changes the kit.

## Review

Show `preview-vN.html` as a file: it is the whole email with every image, viewable in Claude and, downloaded, in any browser.

## Final email

When the user approves the preview:

1. `node S export body-vN.html upload`: the images, numbered in order (`01-veranda-glass-sliding-doors.jpg` …), and `links.txt`. Deliver the images as one zip. A `frame-…` file among them is a frame image whose library link is gone or couldn't be checked: it is uploaded like the rest and its new link replaces the frame's own, and **Voor de developer** asks for a lasting link in the frame.
2. When the marketer pastes the library links (hand-over step 2), write them into `upload/links.txt`, one `01-name.jpg https://…` per line.
3. `node S final body-vN.html upload/links.txt email.html` swaps the library links in and checks the email again. Done when it prints `FINAL`; deliver `email.html` as a file to copy.

## Hand-over

Numbered steps in plain words, ahead of everything else; steps 1–2 come with the preview, 3–6 with the final email:

1. Look at the preview; say what should change, or that it is good.
2. Download the zip, upload its images in Customer Insights → Assets → Library, and paste each image's link here, after its file name.
3. Copy the final email: the copy button of the file, or open it with Notepad (right-click → Open with), select all and copy. In Customer Insights open the email, choose **HTML**, replace everything and paste.
4. Subject line: … Preheader: … (the fields at the top of the email).
5. Only with personalisation: per label, where to bind it in **Personalize** (field and fallback), and each condition's rule.
6. **Preview and test**, then **Check content**, then a test send to yourself; look at it on your phone and your computer.

Then **Voor de developer**: the script's `WARNING` lines, the open placeholders, the Voorstellen, and `Not checked here: <…>`.
