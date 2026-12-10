# Feedback rounds

Each round writes the next version as a new file, `-vN` in its name (`body-v2.html` and its `preview-v2.html` for Customer Insights, `<name>-v2.html` for a Magento body built by hand or a PDF; in `tm-mjml`, git holds the versions), and leaves the previous one untouched. Beside `BRIEF.md`, `DECISIONS.md` holds one line per decision under **Accepted**, **Rejected** or **Open**, each with the version it was made in.

Each round:

1. Read the brief and the decisions before touching the email.
2. Split the feedback into numbered items, one per point; ask before building where an item is ambiguous.
3. Build the next version from the previous one. Done when every item has a change or a reason it has none.
4. Check that every Accepted decision is still in the new version, then run the platform's check.
5. Report each item with what changed and where to see it, then a separate **My own calls (veto any)** list for changes the user didn't ask for, and each Voorstel.
6. Update `DECISIONS.md`.
