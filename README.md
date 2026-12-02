# Client Finder Demo

Client Finder helps a web design studio review local website opportunities. This portfolio edition uses fictional Hampshire businesses and sample audit findings.

**[Try the live demo](https://adiboioioi.github.io/client-finder-demo/)**. Open it in your browser to filter leads, review audit evidence and try the website concepts.

## Run locally

Requires Node.js 24 or newer. The demo has no package dependencies or API keys.

```sh
npm start
npm test
```

In Windows PowerShell, use `npm.cmd start` and `npm.cmd test`. Open [Client Finder on localhost](http://127.0.0.1:4192).

## Take the tour

1. Search by business, town, or industry. Filter by website status to see which leads need work.
2. Open **View evidence** on Oak & Stone Garden Co. Each sample finding shows its contribution to the opportunity score.
3. Choose **Open website concept** to view the industry template filled in with the fictional business name and town.

The portfolio work centred on the dashboard, evidence-based scoring and reusable industry templates. The demo uses a small Node.js HTTP server, server-rendered HTML and CSS. Scores come from the sample findings and are capped at 100. The test suite covers scoring, filters, previews and the demo’s HTTP routes.

`npm run build` generates the GitHub Pages version in `dist/` using the same templates. The hosted version filters leads in the browser. GitHub Pages serves the generated files from the `gh-pages` branch.

## Screenshots

### Lead dashboard

![Client Finder dashboard with sample opportunities and website status filters](docs/dashboard.png)

### Website concept

![Oak & Stone Garden Co. fictional website concept](docs/website-concept.png)
