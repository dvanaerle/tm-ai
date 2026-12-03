---
name: tm-probe
description: Probes what this Claude environment can run: Node, Python, a browser, network access and publishing a built HTML file. Use whenever the user asks to test, check or probe the environment or its sandbox.
---

# Environment probe

A throwaway skill that reports what this environment can run. The report is the deliverable: pass it on exactly as the script prints it.

1. **Run** `node scripts/probe.mjs <dir>` from this skill's folder, with `<dir>` the folder whose files the user can open or download from the chat (where this environment puts output files). Done when the report is printed. If `node` is missing, run `python3 --version; command -v node nodejs` instead and report that output.
2. **Report** the printed lines to the user in one code block, unchanged, and say which folder you used as `<dir>`.
3. **Deliver** `<dir>/probe.html` as the file itself, the way this environment presents or shares a file it created (as an artifact where HTML files show as one). The reply holds the report and the delivered file; the file's HTML stays in the file. Say how you delivered it: artifact, download link, or path.
4. **Persist check:** when the user asks whether the file is still there, run `node scripts/probe.mjs --persist <dir>` with the same `<dir>` and report its line unchanged.
