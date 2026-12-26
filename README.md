<div align="center">

# Client Finder

**Lead discovery, evidence-based website audits, and concept previews for independent web design studios.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_Client_Finder-0A6B5C?style=for-the-badge&logo=github&logoColor=white)](https://adiboioioi.github.io/client-finder-demo/)
![Node.js 24+](https://img.shields.io/badge/Node.js-24%2B-141A16?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-0A6B5C?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-24292F?style=for-the-badge&logo=githubpages&logoColor=white)

**[Try the live demo](https://adiboioioi.github.io/client-finder-demo/)** · [Features](#features) · [Take the tour](#take-the-tour) · [Public vs private](#public-vs-private) · [Run locally](#run-locally)

*Built for Studio by Adi. All businesses in this public repository are fictional. No sign-in, tracking, or API keys are required.*

</div>

## Overview

[![Client Finder dashboard showing the frosted topbar, opportunity ledger, and filtered lead cards](docs/dashboard.png)](https://adiboioioi.github.io/client-finder-demo/)

## Features

- **Instant search & status filtering:** Filter fictional Hampshire leads by name, town, industry, or website status in real time with URL-synced state.
- **Evidence-based opportunity scoring:** Every score adds up transparent audit findings capped at 100 — no black-box ratings.
- **Industry-tailored concept previews:** Each lead opens a live website redesign concept matched to its sector and location.
- **Fluid motion & craft:** Frosted translucent topbar with scroll-progress hairline, eased smooth scrolling, scroll-linked ledger parallax, cursor-tracked card spotlight, and cross-page View Transitions.
- **Zero dependencies:** Pure HTML, CSS, vanilla JS, and Node.js 24+ built-ins. Runs with zero `npm install`.

## Take the tour

1. **Filter leads.** Type a business name, town, or industry, or select a website status.
2. **Inspect audit evidence.** Open **View evidence** on Oak & Stone Garden Co. to see how five sample findings sum to `75/100`.
3. **Preview a website concept.** Open **Website concept** on any lead to view a clean, animated redesign mockup.

### Audit evidence

[![Audit findings for the fictional Oak & Stone Garden Co., with points per finding](docs/audit-evidence.png)](https://adiboioioi.github.io/client-finder-demo/evidence/oak-stone/)

### Website concept

[![Animated website concept preview for the fictional Oak & Stone Garden Co.](docs/website-concept.png)](https://adiboioioi.github.io/client-finder-demo/preview/oak-stone/)

## Public vs private

| Capability | Public portfolio demo | Private workspace |
| --- | --- | --- |
| Lead dataset | 6 fictional Hampshire businesses | Companies House discovery + SQLite |
| Opportunity audit | Sample findings & scoring breakdown | Live robots-aware HTTP/HTML audit |
| Website concepts | Interactive industry templates | Tailored prospect preview concepts |
| Pipeline & drag-and-drop | Not included | Kanban stage drag-and-drop + Sheets sync |
| Outreach & suppression | Not included | Consent-gated Gmail send & opt-out list |
| API keys / secrets | None required | Stored locally in ignored `.env` |

## Run locally

Requires Node.js 24 or newer. Zero install step required.

```sh
npm start
```

Open `http://127.0.0.1:4192`. To run tests or rebuild the static GitHub Pages bundle:

```sh
npm test
npm run build
```

In Windows PowerShell, use `npm.cmd start`, `npm.cmd test`, and `npm.cmd run build`.

## License

[MIT](LICENSE)
