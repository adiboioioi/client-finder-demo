<div align="center">

# Client Finder

**Lead discovery, evidence-based website audits, and concept previews for independent web design studios.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_Client_Finder-0A6B5C?style=for-the-badge&logo=github&logoColor=white)](https://adiboioioi.github.io/client-finder-demo/)
![Node.js 24+](https://img.shields.io/badge/Node.js-24%2B-171916?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-0A6B5C?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-24292F?style=for-the-badge&logo=githubpages&logoColor=white)

**[Try the live demo](https://adiboioioi.github.io/client-finder-demo/)** · [Take the tour](#take-the-tour) · [Full app vs public demo](#full-app-vs-public-demo) · [Run locally](#run-locally)

*Built for Studio by Adi. All businesses in this public repository are fictional. No sign-in, tracking, or API keys are required.*

</div>

## Overview

[![Client Finder dashboard showing the translucent topbar, status ledger, and filtered lead cards](docs/dashboard.png)](https://adiboioioi.github.io/client-finder-demo/)

## Take the tour

1. **Filter leads instantly.** Search by business name, town, or industry, or filter by website status.
2. **Inspect audit evidence.** Open **View evidence** on Oak & Stone Garden Co. to see how each sample finding adds up to its opportunity score (capped at 100).
3. **Preview a website concept.** Open **Website concept** on any lead to see an industry-tailored layout generated from the business profile.

### Audit evidence

[![Audit findings for the fictional Oak & Stone Garden Co., with points per finding](docs/audit-evidence.png)](https://adiboioioi.github.io/client-finder-demo/evidence/oak-stone/)

### Website concept

[![Website concept preview for the fictional Oak & Stone Garden Co.](docs/website-concept.png)](https://adiboioioi.github.io/client-finder-demo/preview/oak-stone/)

## Full app vs public demo

| Capability | Public portfolio demo | Private workspace |
| --- | --- | --- |
| Lead dataset | 6 fictional Hampshire businesses | Companies House discovery + SQLite |
| Website audit | Sample findings & scoring breakdown | Live robots-aware HTTP/HTML audit |
| Website concepts | Interactive industry templates | Tailored prospect preview concepts |
| Website suggestions | Disabled | Brave Search API lookup |
| Outreach & pipeline | Not included | Approval-gated Gmail & Sheets sync |
| API keys / secrets | None required | Configured locally via `.env` |

Keeping automated discovery, provider keys, and outreach inside the private repository lets visitors explore the full UI concept safely without exposing credentials or contacting real businesses.

## Run locally

Requires Node.js 24 or newer. Zero npm install required.

```sh
npm start
```

Open `http://127.0.0.1:4192`. Run the test suite or rebuild the static GitHub Pages bundle with:

```sh
npm test
npm run build
```

In Windows PowerShell, use `npm.cmd start`, `npm.cmd test`, and `npm.cmd run build`.

## License

[MIT](LICENSE)
