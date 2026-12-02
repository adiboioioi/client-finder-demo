const themes = {
  'Home Services': ['#18362b', '#e4eece', 'Crafted with care.', 'A dependable team for the work your home needs.', 'Discuss your project', ['Planning', 'Project work', 'Ongoing care']],
  'Food & Drink': ['#603022', '#f3d9b8', 'Good food. Good company.', 'A local spot to slow down and share something good.', 'Plan a visit', ['Our menu', 'Visit us', 'Get in touch']],
  'Health & Wellness': ['#3e2a55', '#e9dcf8', 'Find your rhythm.', 'Make time for movement and feel more at home in your routine.', 'Ask about a session', ['Getting started', 'Our approach', 'Sessions']],
  'Retail': ['#63304e', '#f5d9e9', 'Find something special.', 'Discover a thoughtfully assembled local collection.', 'Ask about the collection', ['Collections', 'In store', 'Get in touch']],
  'Beauty & Personal Care': ['#51403a', '#fbdecf', 'Make time for you.', 'A welcoming space for your next appointment.', 'Ask about availability', ['Treatments', 'Appointments', 'Visit us']],
  'Professional Services': ['#1d3e64', '#d6eaff', 'Clear advice. Local expertise.', 'Start a conversation about what matters to your business.', 'Arrange a conversation', ['Our approach', 'How we help', 'Get in touch']]
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function preview(lead, { root = '/', suffix = '' } = {}) {
  const [ink, pale, headline, copy, cta, services] = themes[lead.industry] || themes['Professional Services'];
  const name = escape(lead.name);
  const initials = name.split(' ').filter(word => /^[A-Z]/i.test(word)).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + name + ' · Fictional website concept</title><style>' +
    ':root{--ink:' + ink + ';--pale:' + pale + '}*{box-sizing:border-box}body{margin:0;background:#f9f8f4;color:var(--ink);font:16px/1.5 system-ui,sans-serif}' +
    '.notice{text-align:center;padding:9px;background:var(--ink);color:white;font-size:13px}header{display:flex;justify-content:space-between;align-items:center;padding:24px 6%;font-weight:750}a{color:inherit}' +
    '.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:5%;padding:38px 6% 60px;align-items:center}.label{font-size:13px;text-transform:uppercase;letter-spacing:.14em;font-weight:700}' +
    'h1,h2{font-family:Georgia,serif;line-height:1.05}h1{font-size:clamp(42px,8vw,100px);font-weight:400;letter-spacing:-.055em;margin:14px 0}p{max-width:38ch}.button{display:inline-block;text-decoration:none;background:var(--ink);color:#fff;padding:12px 18px;margin-top:8px}' +
    '.mark{min-height:300px;display:grid;place-items:center;background:radial-gradient(ellipse at 20% 70%,var(--pale) 0 20%,transparent 21%),repeating-radial-gradient(ellipse at 80% 110%,transparent 0 25px,#ffffff35 26px 27px),var(--ink);color:var(--pale);font:clamp(65px,17vw,180px)/1 Georgia;border-radius:50% 50% 6px 6px;letter-spacing:-.08em}' +
    '.services{background:var(--pale);padding:34px 6%}.services ul{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;list-style:none;padding:0}.services li{padding:20px;background:#ffffff80;font-weight:650}.contact{padding:36px 6%}.contact h2{font-size:34px}' +
    '@media(max-width:570px){.hero{grid-template-columns:1fr;gap:28px}.mark{min-height:200px}.services ul{grid-template-columns:1fr}header{gap:14px}}</style></head><body>' +
    '<div class="notice">Fictional website concept · <a href="' + root + 'evidence/' + escape(lead.id) + suffix + '">Back to audit evidence</a></div><header><strong>' + name + '</strong><a href="#contact">Contact</a></header>' +
    '<main><section class="hero"><div><div class="label">' + escape(lead.location || lead.industry) + '</div><h1>' + headline + '</h1><p>' + copy +
    '</p><a class="button" href="#contact">' + cta + '</a></div><div class="mark" aria-hidden="true">' + initials + '</div></section>' +
    '<section class="services"><h2>Explore ' + name + '</h2><ul>' + services.map(item => '<li>' + item + '</li>').join('') +
    '</ul></section><section class="contact" id="contact"><h2>' + cta +
    '</h2><p>Contact details and the enquiry form will be added with the business’s approval.</p></section></main></body></html>';
}
