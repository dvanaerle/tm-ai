# Environment probe for claude.ai

A throwaway skill, `tm-probe`, that reports what claude.ai's sandbox can run. Its answers settle the assumptions the plug-and-play plan for the design skills rests on. Run it before building on them, and again when claude.ai changes. It is never released: the release workflow only zips `skills/`.

## Build the zips

```
python evals/probe/zip.py
```

This writes `tmp/probe/tm-probe.zip` (description of 201 characters) and `tmp/probe/tm-probe-200.zip` (197 characters).

## Run it

Do every step in claude.ai web, then repeat steps 2–5 in the Claude desktop app (chat, not the Code tab).

1. **Upload.** Settings → Capabilities → Skills → Upload, and pick `tm-probe.zip`. If the upload refuses the description, record the message and upload `tm-probe-200.zip` instead.
2. **Trigger without naming it.** In a new chat: `Test eens wat deze omgeving allemaal kan draaien.` Record whether Claude used the skill (it reads `tm-probe` before answering). If it didn't, follow up with `Gebruik de tm-probe skill.`
3. **Watch the delivery.** While Claude answers, note whether the HTML of `probe.html` streams in the reply (it was retyped) or only a file or artifact appears (it was published).
4. **Read the artifact.** Open what Claude delivered, wait two seconds, and copy the text box at the bottom.
5. **Persistence.** In the same chat: `Staat het bestand er nog? Doe de persist-check.`
6. **Clean up.** Remove `tm-probe` from your skills.

Paste into the chat with the maintainer agent: the report block from step 2, the text box from step 4, the line from step 5, and your notes on steps 1–3.

## What each answer settles

| Probe | Pass | Decision it settles | On a fail |
|---|---|---|---|
| Upload of a 201-character description | accepted | Q6: the description limit | Stay within the limit the upload reports; `tools/check-skills.mjs` enforces the 1024 of the skill format |
| Trigger without naming | skill used | Q6: triggering | Make the description pushier; retest |
| `node` line | a version | Q9: Node scripts | Python port or hand assembly reopens |
| `playwright`, `browser binaries` | anything found | Q3: visual checks in the sandbox | Expected: checks listed as "not checked" |
| `net npm registry iconify` | HTTP 200 | Q12b: bento icon fallback | Inline SVG icons in the skill instead |
| `net tuinmaximaal.nl` | expected FAIL | Q12b, Q17: live baseline and photos | A 200 means the live site is reachable: use it |
| HTML did not stream, `File intact` PASS | both | Q10, Q11: publish without retyping | Shrink or precompile the theme reopens |
| `Tailwind`, `React` PASS | both | Q11: artifact hosts | Inline the libraries or drop React |
| `Data-URI image` PASS, `External image` FAIL | both | Q4: photo rule | A pass on the external image means live photo URLs work |
| Persist check | `PERSIST: yes` | Q13: rounds start from the source | Expected either way; the rebuild path covers a no |

## Results

| Date | App | Upload | Trigger | node | Playwright | npm registry | tuinmaximaal.nl | Streamed? | File intact | Tailwind | React | Data URI | External image | Persist |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 | web | accepted with 201 characters | yes, unnamed Dutch prompt | v22.23.5, Python 3.13 | 1.63 with Chromium in `/opt/pw-browsers` (`PLAYWRIGHT_BROWSERS_PATH`) | 200 | 200 | no | PASS | PASS | PASS | PASS | FAIL (blocked) | yes, after 2 min |
| | desktop | | | | | | | | | | | | | |
| 2026-12-10 | ChatGPT (Chat and Work) | accepted (the released zips, up to 383 characters) | yes, unnamed Dutch prompt | yes (`check-prototype.mjs` ran) | no browser (`shoot.mjs` could not run) | | | | | | | | | |

Notes, 2026-12-03 web: Iconify API, jsDelivr and unpkg reachable from the sandbox, so this organisation's egress is wider than the default. `sharp`, `pdf-lib`, `pptxgenjs` and `playwright` are installed globally. Claude took a 390 px screenshot with Playwright and, asked to look at the PNG, described its layout and line wraps: screenshots work as a self-check.
