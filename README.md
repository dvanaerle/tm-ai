# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®. Download a zip, upload it to Claude or ChatGPT, and the skill runs whenever a task fits.

| Skill | For | Download |
| --- | --- | --- |
| [tuinmaximaal-web-design](skills/tuinmaximaal-web-design/SKILL.md) | Page, section and component prototypes | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-web-design.zip) |
| [tuinmaximaal-email](skills/tuinmaximaal-email/SKILL.md) | Newsletters, Magento emails and their PDFs | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-email.zip) |
| [tuinmaximaal-present](skills/tuinmaximaal-present/SKILL.md) | Slide decks and bento sheets | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-present.zip) |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy, translation and review in the brand voice | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-copy.zip) |
| [tuinmaximaal-magento-content](skills/tuinmaximaal-magento-content/SKILL.md) | CMS and category pages, campaigns, email templates | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-magento-content.zip) |
| [apple-hig](skills/apple-hig/SKILL.md) (personal) | Web UX by Apple's Human Interface Guidelines | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/apple-hig.zip) |

Run the web-design, email and present skills in Claude, which checks its own layout in a browser. To see a design as it really looks, download the HTML and open it in a browser on a computer.

A new [release](https://github.com/dvanaerle/tm-ai/releases/latest) lists the zips that changed: remove the skill, then upload the new zip.

<details>
<summary><b>Install in Claude</b> (claude.ai or the desktop app)</summary>

A skill the organization shares is already under **Customize → Skills**. For any other:

1. [**Customize → Skills**](https://claude.ai/customize/skills) → **+ Add → Upload skill**.

   ![Customize → Skills, with the Add menu open on Upload skill](docs/install/1-add-upload-skill.png)

2. Drop the zip in **Skill file** → **Upload**.

   ![Upload a skill: drop the zip, then Upload](docs/install/2-drop-zip.png)

Remove: the skill's **⋯ → Remove**.

</details>

<details>
<summary><b>Install in ChatGPT</b></summary>

1. [**Skills**](https://chatgpt.com/skills) → **Add → Upload from your computer**.

   ![ChatGPT Skills, with the Add menu open on Upload from your computer](docs/install/chatgpt-1-add-upload.png)

2. Drop the zip in the box; at **Skill uploaded** → **Done**.

   ![Upload a skill: drop the zip, then Done](docs/install/chatgpt-2-drop-zip.png)

Remove: the skill's **⋯ → Delete**.

</details>

Maintaining the skills: [CONTRIBUTING.md](CONTRIBUTING.md).
