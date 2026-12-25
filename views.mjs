import { opportunities, score } from './examples.mjs';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const statuses = { 'needs-work': 'Website needs work', missing: 'No website', audited: 'Audited', unknown: 'Website unknown' };
const tones = { 'needs-work': 'needs', missing: 'absence', audited: 'neutral', unknown: 'neutral' };
const logo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m12 12 6-6"/></svg>';
const place = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const magnifier = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>';

function layout(title, content, root, script = '') {
  const defaultScripts = '<script src="' + root + 'motion.js" defer></script>';
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="theme-color" content="#f4f5f2">' +
    '<meta name="description" content="Explore fictional Hampshire businesses, evidence-based opportunity scores, and tailored website redesign concepts. No API keys required.">' +
    '<meta property="og:title" content="' + escape(title) + ' · Client Finder Demo">' +
    '<meta property="og:description" content="Lead discovery, evidence-based website audits, and concept previews for independent web design studios.">' +
    '<meta property="og:type" content="website">' +
    '<meta property="og:image" content="' + root + 'og-image.png">' +
    '<meta name="twitter:card" content="summary_large_image">' +
    '<title>' + escape(title) + ' · Client Finder Demo</title><link rel="stylesheet" href="' + root + 'style.css">' + defaultScripts + script + '</head><body>' +
    '<header class="topbar demo-topbar"><a class="brand" href="' + root + '"><span class="brand-icon">' + logo + '</span><span>Client<span class="brand-accent">Finder</span></span></a>' +
    '<div class="top-meta"><a class="top-link" href="' + root + '#opportunities">Opportunities</a><span class="private"><i></i> Fictional data</span></div></header>' +
    '<main class="content demo-content">' + content +
    '<footer class="demo-footer"><span>Studio by Adi · Public portfolio demo with fictional Hampshire leads</span>' +
    '<span>No sign-in, tracking, or API keys required</span></footer></main></body></html>';
}

function leadCard(lead, root, suffix) {
  const value = score(lead.findings);
  const search = [lead.name, lead.location, lead.industry].map(item => item.toLowerCase());
  const isUnknown = lead.status === 'unknown';
  const scoreBadge = '<span class="score' + (value >= 75 ? ' strong' : '') + '" aria-label="' +
    (isUnknown ? 'Not scored' : 'Opportunity score ' + value + ' out of 100') + '">' +
    (isUnknown ? '—' : value + '<span class="score-max">/100</span>') + '</span>';

  return '<article class="lead-card" data-search="' + escape(search.join('|')) + '" data-status="' + lead.status + '"><div class="lead-top"><span class="lead-avatar" aria-hidden="true">' + lead.initials + '</span>' +
    '<div class="lead-title"><h3>' + escape(lead.name) + '</h3><span>' + escape(lead.industry) + '</span></div>' +
    scoreBadge + '</div>' +
    '<div class="lead-meta"><span>' + place + escape(lead.location) + '</span><span class="tag ' + tones[lead.status] + '">' + statuses[lead.status] + '</span></div>' +
    '<div class="lead-evidence">' + (lead.findings.length ? lead.findings.slice(0, 2).map(item => '<span>' + escape(item.label) + '</span>').join('') :
      '<span>' + (isUnknown ? 'Website still unverified' : 'No issues in sample audit') + '</span>') + '</div>' +
    '<div class="lead-footer"><a class="btn ghost" href="' + root + 'evidence/' + lead.id + suffix + '">View evidence</a><a class="btn text" href="' + root + 'preview/' + lead.id + suffix + '">Website concept</a></div></article>';
}

export function dashboard(params, { root = '/', suffix = '', browserFilters = false } = {}) {
  const query = (params.get('q') ?? '').trim().slice(0, 100);
  const status = params.get('status') ?? '';
  const leads = opportunities.filter(lead =>
    (!status || lead.status === status) &&
    [lead.name, lead.location, lead.industry].some(value => value.toLowerCase().includes(query.toLowerCase()))
  ).sort((a, b) => score(b.findings) - score(a.findings));
  const byStatus = Object.groupBy(opportunities, lead => lead.status);
  const metrics = [
    ['Sample leads', opportunities.length, 'Across three Hampshire towns'],
    ['High opportunity', opportunities.filter(lead => score(lead.findings) >= 75).length, 'Score of 75 or higher'],
    ['Website needs work', byStatus['needs-work']?.length ?? 0, 'Has sample audit findings'],
    ['Website unknown', byStatus.unknown?.length ?? 0, 'Awaiting evidence']
  ];
  const cards = metrics.map(([label, value, note]) =>
    '<article class="metric"><div class="metric-top">' + label + '</div><div class="metric-value">' +
    value + '</div><div class="metric-note">' + note + '</div></article>').join('');
  const breakdown = Object.entries(statuses).map(([key, label]) => {
    const total = byStatus[key]?.length ?? 0;
    return '<div><dt>' + label + '</dt><dd><span class="ledger-track" aria-hidden="true"><span style="--share:' +
      (100 * total / opportunities.length) + '%"></span></span>' + total + '</dd></div>';
  }).join('');
  const options = Object.entries(statuses).map(([key, label]) => '<option value="' + key + '"' +
    (key === status ? ' selected' : '') + '>' + label + '</option>').join('');
  const scripts = browserFilters ? '<script src="' + root + 'filter.js" defer></script>' : '';
  return layout('Overview', '<div class="page-head"><div><h1>Overview</h1><p>Studio by Adi portfolio demo</p></div></div>' +
    '<section class="hero" data-demo-entrance><div class="hero-inner"><span class="hero-kicker">' + place + ' Southampton &amp; Hampshire</span>' +
    '<h2>Review local website opportunities</h2><p>Explore fictional Hampshire businesses, read the evidence behind each score, and open a tailored redesign concept.</p>' +
    '<div class="hero-actions"><a class="btn hero-button" href="#opportunities">Explore opportunities</a><a class="btn secondary" href="' + root + 'evidence/oak-stone' + suffix + '">Inspect sample audit</a></div>' +
    '<p class="hero-note">Live discovery and email outreach run only in the private workspace. No API keys are exposed in this demo.</p></div>' +
    '<div class="hero-ledger"><h3>Sample website status</h3><dl>' + breakdown + '</dl></div></section>' +
    '<div class="metrics">' + cards + '</div><section class="leads-section" id="opportunities"><div class="section-head"><div><h2>Lead opportunities</h2>' +
    '<p id="lead-count" aria-live="polite">' + leads.length + ' ' + (leads.length === 1 ? 'business' : 'businesses') + ' · Highest score first</p></div></div>' +
    '<form class="filters demo-filters" method="get" action="' + root + '"><label class="search-field">' + magnifier + '<input name="q" type="search" value="' + escape(query) +
    '" placeholder="Search business, town, or industry" aria-label="Search business, town, or industry"></label><select name="status" aria-label="Website status">' +
    '<option value="">All website statuses</option>' + options + '</select>' +
    (browserFilters ? '' : '<button class="btn primary" type="submit">Filter</button>') +
    '<a class="btn secondary" href="' + root + '">Reset</a></form>' +
    '<div class="lead-grid">' + leads.map(lead => leadCard(lead, root, suffix)).join('') + '</div>' +
    '<p class="empty" id="lead-empty"' + (leads.length ? ' hidden' : '') + '>No leads match those filters.</p></section>',
    root, scripts);
}

export function evidencePage(lead, { root = '/', suffix = '' } = {}) {
  const value = score(lead.findings);
  const list = lead.findings.map(item => '<div><div><strong>' + escape(item.label) + '</strong><p>' + escape(item.detail) +
    '</p></div><span class="tag absence">+' + item.points + '</span></div>').join('');
  return layout('Audit evidence', '<a class="btn secondary demo-back" href="' + root + '">Back to dashboard</a><div class="page-head"><div><h1>' +
    escape(lead.name) + '</h1><p>' + escape(lead.industry) + ' · ' + escape(lead.location) + '</p></div></div>' +
    '<section class="panel"><div class="panel-head"><div><h2>Audit evidence</h2><p>' +
    (lead.status === 'unknown' ? 'Awaiting evidence' : 'Opportunity score ' + value + '/100') + '</p></div>' +
    '<span class="tag ' + tones[lead.status] + '">' + statuses[lead.status] + '</span></div>' +
    '<p class="help">Each finding contributes points. The total is capped at 100.</p>' +
    (list ? '<div class="findings">' + list + '</div>' : '<p class="help">No scoring evidence is recorded for this example.</p>') +
    '<div class="inline-actions"><a class="btn primary" href="' + root + 'preview/' + lead.id + suffix + '">Open website concept</a></div></section>', root);
}
