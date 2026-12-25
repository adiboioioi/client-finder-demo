const themes = {
  'Home Services': ['#18362b', '#e8efe4', 'Crafted with care', 'A dependable team for the work your home needs.', 'Discuss your project', ['Planning', 'Project work', 'Ongoing care']],
  'Food & Drink': ['#562b1f', '#f4e3ce', 'Good food, good company', 'A local spot to slow down and share something freshly made.', 'Plan a visit', ['Our menu', 'Visit us', 'Get in touch']],
  'Health & Wellness': ['#352847', '#ece6f5', 'Find your rhythm', 'Make time for movement and feel more at home in your routine.', 'Ask about a session', ['Getting started', 'Our approach', 'Sessions']],
  'Retail': ['#572a43', '#f5e4ee', 'Find something special', 'Discover a thoughtfully assembled local collection.', 'Ask about the collection', ['Collections', 'In store', 'Get in touch']],
  'Beauty & Personal Care': ['#473832', '#f7e6dc', 'Make time for you', 'A calm, welcoming space for your next appointment.', 'Ask about availability', ['Treatments', 'Appointments', 'Visit us']],
  'Professional Services': ['#1a3556', '#e2ebf5', 'Clear advice, local expertise', 'Start a conversation about what matters to your business.', 'Arrange a conversation', ['Our approach', 'How we help', 'Get in touch']]
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function preview(lead, { root = '/', suffix = '' } = {}) {
  const [ink, pale, headline, copy, cta, services] = themes[lead.industry] || themes['Professional Services'];
  const name = escape(lead.name);
  const initials = name.split(' ').filter(word => /^[A-Z]/i.test(word)).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  const serviceItems = services.map((item, idx) =>
    '<li><span class="idx">0' + (idx + 1) + '</span><strong>' + item + '</strong></li>'
  ).join('');

  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="description" content="Fictional website redesign concept for ' + name + '.">' +
    '<title>' + name + ' · Fictional website concept</title><style>' +
    '@view-transition{navigation:auto}' +
    '::view-transition-old(root){animation:cf-out 240ms cubic-bezier(0.4,0,1,1) both}' +
    '::view-transition-new(root){animation:cf-in 420ms cubic-bezier(0.16,1,0.3,1) both}' +
    '@keyframes cf-out{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-8px)}}' +
    '@keyframes cf-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}' +
    '@keyframes cf-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}' +
    ':root{--ink:' + ink + ';--pale:' + pale + ';--ease-out:cubic-bezier(0.16,1,0.3,1);--ease-spring:cubic-bezier(0.32,0.72,0,1)}' +
    '*{box-sizing:border-box}html{overflow-x:clip;scroll-behavior:smooth}body{margin:0;min-height:100svh;overflow-x:clip;background:#f9f9f7;color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}' +
    '.hero>*{animation:cf-rise 680ms var(--ease-out) both}.hero>:nth-child(2){animation-delay:110ms}' +
    '.services li{animation:cf-rise 620ms var(--ease-out) both}.services li:nth-child(2){animation-delay:80ms}.services li:nth-child(3){animation-delay:160ms}' +
    ':focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:4px}' +
    '.notice{position:sticky;top:0;z-index:10;display:flex;justify-content:center;align-items:center;gap:12px;padding:10px 16px;background:rgba(20,24,22,0.86);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);color:#fff;font-size:13px;font-weight:500}' +
    '.notice a{color:#fff;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}' +
    'header{max-width:1160px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;padding:24px 32px}' +
    'header strong{font-size:16px;font-weight:600;letter-spacing:-0.015em}' +
    'header a{color:var(--ink);text-decoration:none;font-size:14px;font-weight:500;white-space:nowrap}' +
    '.hero{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1.15fr 0.85fr;gap:48px;padding:48px 32px 72px;align-items:center}' +
    '.label{display:inline-flex;align-items:center;padding:4px 10px;border-radius:6px;background:var(--pale);color:var(--ink);font-size:12px;font-weight:500}' +
    'h1{margin:16px 0;font-size:clamp(38px,6vw,68px);font-weight:500;line-height:1.04;letter-spacing:-0.03em;text-wrap:balance;hanging-punctuation:first last}' +
    'p{margin:0;max-width:42ch;color:rgba(0,0,0,0.68);font-size:17px;line-height:1.5}' +
    '.button{display:inline-flex;align-items:center;margin-top:24px;padding:12px 20px;border-radius:10px;text-decoration:none;white-space:nowrap;background:var(--ink);color:#fff;font-size:14px;font-weight:500;box-shadow:0 8px 22px rgba(20,30,24,0.14),inset 0 1px 0 rgba(255,255,255,0.14);transition:transform 180ms var(--ease-spring),box-shadow 180ms var(--ease-out),opacity 140ms var(--ease-out)}' +
    '.button:hover{transform:translateY(-1px);box-shadow:0 12px 28px rgba(20,30,24,0.18),inset 0 1px 0 rgba(255,255,255,0.16)}' +
    '.button:active{transform:scale(0.97) translateY(0)}' +
    '.monogram{position:relative;overflow:hidden;aspect-ratio:4/3;display:flex;flex-direction:column;justify-content:space-between;padding:28px;border-radius:18px;background:var(--ink);color:var(--pale);box-shadow:0 18px 42px rgba(20,30,24,0.16)}' +
    '.monogram::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(145deg,rgba(255,255,255,0.10) 0%,rgba(255,255,255,0.03) 34%,rgba(255,255,255,0) 62%,rgba(0,0,0,0.14) 100%)}' +
    '.monogram .meta{position:relative;z-index:1;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:500;opacity:0.78}' +
    '.monogram .glyph{position:relative;z-index:1;font-size:clamp(56px,10vw,120px);font-weight:500;line-height:0.95;letter-spacing:-0.05em}' +
    '.services{background:var(--pale);padding:64px 32px}' +
    '.services-inner,.contact{max-width:1160px;margin:0 auto}' +
    'h2{margin:0 0 24px;font-size:clamp(24px,3vw,32px);font-weight:500;line-height:1.15;letter-spacing:-0.02em}' +
    '.services ul{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;list-style:none;margin:0;padding:0}' +
    '.services li{display:flex;flex-direction:column;gap:24px;padding:24px;border-radius:14px;background:rgba(255,255,255,0.86);border:1px solid rgba(0,0,0,0.06);box-shadow:0 1px 2px rgba(20,30,24,0.04);transition:transform 220ms var(--ease-spring),box-shadow 220ms var(--ease-spring)}' +
    '.services li:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(20,30,24,0.07)}' +
    '.services .idx{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:500;font-variant-numeric:tabular-nums slashed-zero;color:rgba(0,0,0,0.5)}' +
    '.services strong{font-size:16px;font-weight:500}' +
    '.contact{padding:72px 32px}' +
    '@media(max-width:720px){.hero{grid-template-columns:1fr;gap:32px;padding:32px 20px 56px}.services,.contact,header{padding-inline:20px}.services ul{grid-template-columns:1fr}}' +
    '@media(prefers-reduced-motion:reduce){@view-transition{navigation:none}.button,.services li{transition:none}.button:hover,.button:active,.services li:hover{transform:none}}' +
    '</style></head><body>' +
    '<div class="notice">Fictional website concept · <a href="' + root + 'evidence/' + escape(lead.id) + suffix + '">Back to audit evidence</a></div>' +
    '<header><strong>' + name + '</strong><a href="#contact">Contact</a></header>' +
    '<main><section class="hero"><div><span class="label">' + escape(lead.location || lead.industry) + '</span><h1>' + headline + '</h1><p>' + copy +
    '</p><a class="button" href="#contact">' + cta + '</a></div>' +
    '<div class="monogram" aria-hidden="true"><span class="meta">' + escape(lead.industry) + '</span><span class="glyph">' + initials + '</span></div></section>' +
    '<section class="services"><div class="services-inner"><h2>Explore ' + name + '</h2><ul>' + serviceItems +
    '</ul></div></section><section class="contact" id="contact"><h2>' + cta +
    '</h2><p>Contact details and the enquiry form are added only with the business owner’s approval.</p></section></main></body></html>';
}
