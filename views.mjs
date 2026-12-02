import { opportunities, score } from './examples.mjs';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const statuses = { 'needs-work': 'Website needs work', missing: 'No website', audited: 'Audited', unknown: 'Website unknown' };
const tones = { 'needs-work': 'needs', missing: 'absence', audited: 'neutral', unknown: 'neutral' };
const logo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/></svg>';
const place = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';

function layout(title, content, root, script = '') {
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escape(title) + ' · Client Finder Demo</title><link rel="stylesheet" href="' + root + 'style.css">' + script + '</head><body>' +
    '<header class="topbar demo-topbar"><a class="brand" href="' + root + '"><span class="brand-icon">' + logo + '</span><span>Client<span class="brand-accent">Finder</span></span></a>' +
    '<span class="private"><i></i> Fictional data</span></header><main class="content demo-content">' + content + '</main></body></html>';
}

function leadCard(lead, root, suffix) {
  const value = score(lead.findings);
  const search = [lead.name, lead.location, lead.industry].map(value => value.toLowerCase());
  return '<article class="lead-card" data-search="' + escape(search.join('|')) + '" data-status="' + lead.status + '"><div class="lead-top"><span class="lead-avatar ' + lead.tone + '">' + lead.initials + '</span>' +
    '<div class="lead-title"><h3>' + escape(lead.name) + '</h3><span>' + escape(lead.industry) + '</span></div>' +
    '<span class="score ' + (value >= 75 ? 'strong' : value >= 50 ? 'moderate' : 'low') + '" style="--score:' + value +
    '" aria-label="' + (lead.status === 'unknown' ? 'Not scored' : value + ' out of 100') + '"><span>' +
    (lead.status === 'unknown' ? '—' : value) + '</span></span></div>' +
    '<div class="lead-meta"><span>' + place + escape(lead.location) + '</span><span class="tag ' + tones[lead.status] + '">' + statuses[lead.status] + '</span></div>' +
    '<div class="lead-evidence">' + (lead.findings.length ? lead.findings.slice(0, 2).map(item => '<span><i></i>' + escape(item.label) + '</span>').join('') :
      '<span><i></i>' + (lead.status === 'unknown' ? 'Website still unverified' : 'No issues in sample audit') + '</span>') + '</div>' +
    '<div class="lead-footer"><a class="btn ghost" href="' + root + 'evidence/' + lead.id + suffix + '">View evidence</a><a class="btn text" href="' + root + 'preview/' + lead.id + suffix + '">Website concept</a></div></article>';
}

export function dashboard(params, { root = '/', suffix = '', browserFilters = false } = {}) {
  const query = (params.get('q') ?? '').trim().slice(0, 100);
  const status = params.get('status') ?? '';
  const leads = opportunities.filter(lead =>
    (!status || lead.status === status) &&
    [lead.name, lead.location, lead.industry].some(value => value.toLowerCase().includes(query.toLowerCase()))
  ).sort((a, b) => score(b.findings) - score(a.findings));
  const metrics = [
    ['Sample leads', opportunities.length, 'Across three Hampshire locations', 'indigo'],
    ['High opportunity', opportunities.filter(lead => score(lead.findings) >= 75).length, 'Score of 75 or higher', 'mint'],
    ['Website needs work', opportunities.filter(lead => lead.status === 'needs-work').length, 'Supported by sample audit findings', 'amber'],
    ['Website unknown', opportunities.filter(lead => lead.status === 'unknown').length, 'No score until evidence is available', 'lilac']
  ];
  const cards = metrics.map(([label, value, note, tone]) =>
    '<article class="metric"><div class="metric-top"><span class="demo-dot ' + tone + '"></span>' + label + '</div><div class="metric-value">' +
    value + '</div><div class="metric-note">' + note + '</div></article>').join('');
  const options = Object.entries(statuses).map(([key, label]) => '<option value="' + key + '"' +
    (key === status ? ' selected' : '') + '>' + label + '</option>').join('');
  return layout('Overview', '<div class="page-head"><div><h1>Overview</h1><p>Studio by Adi portfolio demo</p>' +
    (browserFilters ? '<p>The full app runs scheduled searches through configured APIs and saves new leads to SQLite. This demo uses fictional leads and sample audits.</p>' : '') +
    '</div></div>' +
    '<section class="hero"><div class="hero-inner"><span class="hero-kicker">' + place + ' SOUTHAMPTON &amp; HAMPSHIRE</span>' +
    '<h2>Find your next great client.</h2><p>Review sample website findings and see how they shape a redesign concept.</p>' +
    '<div class="hero-actions"><a class="btn hero-button" href="#opportunities">Explore opportunities</a></div></div>' +
    '<div class="radar-art" aria-hidden="true"><span class="radar-middle"></span><b class="blip one"></b><b class="blip two"></b><b class="blip three"></b><span class="radar-pin">' + place + '</span></div></section>' +
    '<div class="metrics">' + cards + '</div><section class="leads-section" id="opportunities"><div class="section-head"><div><h2>Lead opportunities</h2>' +
    '<p id="lead-count" aria-live="polite">' + leads.length + ' ' + (leads.length === 1 ? 'business' : 'businesses') + ' · Highest score first</p></div></div>' +
    '<form class="filters demo-filters" method="get" action="' + root + '"><label class="search-field"><input name="q" type="search" value="' + escape(query) +
    '" placeholder="Search business, town, or industry" aria-label="Search business, town, or industry"></label><select name="status" aria-label="Website status">' +
    '<option value="">All website statuses</option>' + options + '</select>' +
    (browserFilters ? '' : '<button class="btn primary" type="submit">Filter</button>') +
    '<a class="btn secondary" href="' + root + '">Reset</a></form>' +
    '<div class="lead-grid">' + leads.map(lead => leadCard(lead, root, suffix)).join('') + '</div>' +
    '<p class="empty" id="lead-empty"' + (leads.length ? ' hidden' : '') + '>No leads match those filters.</p></section>',
    root, browserFilters ? '<script src="' + root + 'filter.js" defer></script>' : '');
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
