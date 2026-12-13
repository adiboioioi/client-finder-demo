<div align="center">

# Client Finder

**A lead discovery and website review tool for independent web design studios.**

[![Try the live demo](https://img.shields.io/badge/Live_Demo-Try_Client_Finder-087E6C?style=for-the-badge&logo=github&logoColor=white)](https://adiboioioi.github.io/client-finder-demo/)
![Node.js 24 or newer](https://img.shields.io/badge/Node.js-24%2B-417E38?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-24292F?style=for-the-badge&logo=githubpages&logoColor=white)

**[Try the live demo](https://adiboioioi.github.io/client-finder-demo/)** · [How the full app works](#how-the-full-app-works) · [Run locally](#run-locally)

*Built for Studio by Adi. The public demo uses fictional Hampshire businesses and needs no sign-in or API keys.*

</div>

## Lead dashboard

[![Client Finder dashboard showing a website status breakdown, opportunity scores and audit summaries](docs/dashboard.png)](https://adiboioioi.github.io/client-finder-demo/)

## Take the tour

1. **Filter leads.** Type a business name, town or industry, or choose a website status. Results update as you type or change the dropdown.
2. **Review the evidence.** Open **View evidence** on Oak & Stone Garden Co. to see how individual sample findings add up to its opportunity score.
3. **Open a website concept.** See how a reusable industry template adapts to the fictional business and its location.

### Audit evidence

[![Audit findings for the fictional Oak & Stone Garden Co., with points for each finding](docs/audit-evidence.png)](https://adiboioioi.github.io/client-finder-demo/evidence/oak-stone/)

### Website concept

[![Website concept for the fictional Oak & Stone Garden Co.](docs/website-concept.png)](https://adiboioioi.github.io/client-finder-demo/preview/oak-stone/)

## How the full app works

The private app runs scheduled Companies House searches for active businesses in the chosen area and industry. It deduplicates results and saves new leads and discovery history to SQLite. With a Brave Search API key configured, it can suggest candidate websites for review.

The public demo includes six fictional leads and sample audit findings. Filters run in the browser. Automated discovery, website suggestions and database storage run in the private app, where provider API keys are configured.

## How the demo is built

The local demo uses a small Node.js HTTP server and shared HTML templates. Opportunity scores sum the sample finding points and are capped at 100. GSAP animates the dashboard entrance and hosted filter feedback, with motion disabled when the browser requests reduced motion. The test suite covers scoring, filtering, previews and HTTP routes.

The static build reuses the same templates and writes the browser-based demo to `dist/`. GitHub Pages serves it from the `gh-pages` branch.

## Run locally

Requires Node.js 24 or newer. The demo bundles the GSAP browser runtime and runs without an npm install step.

```sh
npm start
```

Open [Client Finder on localhost](http://127.0.0.1:4192). To run tests or build the static site, use the commands below.

```sh
npm test
npm run build
```

In Windows PowerShell, use `npm.cmd start`, `npm.cmd test` and `npm.cmd run build`.
