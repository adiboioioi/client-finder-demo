const form = document.querySelector('.demo-filters');
const search = form.elements.q;
const status = form.elements.status;
const leads = document.querySelectorAll('.lead-card');
const count = document.querySelector('#lead-count');
const empty = document.querySelector('#lead-empty');

function showMatches() {
  const query = search.value.trim().slice(0, 100).toLowerCase();
  let matches = 0;
  let changed = false;
  for (const lead of leads) {
    const statusMatches = !status.value || lead.dataset.status === status.value;
    const searchMatches = lead.dataset.search.split('|').some(value => value.includes(query));
    const hidden = !(statusMatches && searchMatches);
    if (lead.hidden !== hidden) changed = true;
    lead.hidden = hidden;
    if (!lead.hidden) matches += 1;
  }
  const text = matches === 1 ? 'business' : 'businesses';
  count.textContent = matches + ' ' + text + ' · Highest score first';
  empty.hidden = matches > 0;
  return changed;
}

const params = new URLSearchParams(location.search);
search.value = params.get('q') ?? '';
const selectedStatus = params.get('status');
if (Array.from(status.options).some(option => option.value === selectedStatus)) status.value = selectedStatus;
showMatches();

function updateFilters() {
  if (showMatches()) {
    const grid = document.querySelector('.lead-grid');
    if (empty.hidden && globalThis.clientFinderMotion?.settleCards) globalThis.clientFinderMotion.settleCards(grid);
    else globalThis.clientFinderMotion?.feedback(empty.hidden ? grid : empty);
  }
  const url = new URL(location.href);
  const query = search.value.trim().slice(0, 100);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (status.value) url.searchParams.set('status', status.value);
  else url.searchParams.delete('status');
  history.replaceState(null, '', url);
}

search.addEventListener('input', updateFilters);
status.addEventListener('change', updateFilters);
form.addEventListener('submit', event => {
  event.preventDefault();
  updateFilters();
});
