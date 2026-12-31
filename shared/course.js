/* ===========================================
   SOS110 COURSE DATA
   Fills lecture pages from course/course.json so the sessions, objectives,
   assignments and glossary are written once. Elements opt in with
   data-fill="<name>"; see fill() below for the names. Key-term slides use renderTerms().
   Pages must be served over http(s) (GitHub Pages, or `python3 -m http.server`
   locally); browsers block fetch() from file:// pages.
   =========================================== */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Every glossary term as a flat list: the official glossary topics first, then the
   older names they replace (aliases) and supporting terms, so decks that look a term
   up by an older name still find it. */
export function termList(course) {
  const out = [];
  course.glossary.forEach(g => g.terms.forEach(t => {
    out.push({ ...t, glossary_module: g.module });
    (t.aliases || []).forEach(a => out.push({ ...t, term: a, glossary_module: g.module }));
  }));
  (course.supporting_terms || []).forEach(t => out.push(t));
  return out;
}

export async function loadSession(sessionId, courseUrl = '../../course/course.json') {
  const course = await (await fetch(courseUrl)).json();
  const all = course.modules.flatMap(m => m.sessions.map((s, i) => ({ ...s, n: i + 1, module: m })));
  const i = all.findIndex(s => s.id === sessionId);
  if (i < 0) throw new Error(`Unknown session ${sessionId}`);
  const s = all[i];
  const all_terms = termList(course);
  const find = names => (names || []).map(t => all_terms.find(g => g.term === t)).filter(Boolean);
  const terms = find(s.terms);
  return { course, session: s, next: all[i + 1], terms, keyTerms: [...terms, ...find(s.extra_terms)] };
}

export function fill(root, { session: s, next, terms, keyTerms = terms }) {
  const put = (name, html) => root.querySelectorAll(`[data-fill="${name}"]`).forEach(el => { el.innerHTML = html; });
  put('module-title', esc(s.module.title));
  put('module-num', s.module.module);
  put('lecture-num', s.n);
  put('reading', esc(s.readings || 'No reading'));
  put('topic', esc(s.topic));
  put('due', esc(s.due || 'Nothing due today'));
  put('chips', terms.map(t => `<span class="chip">${esc(t.term)}</span>`).join(' '));
  put('objectives', s.module.objectives.map(o => `<li>${esc(o)}</li>`).join(''));
  put('assessments', s.module.assessments.map(a => `<li>${esc(a)}</li>`).join(''));
  put('next', next ? `${esc(next.topic)}${next.due ? ` <span class="mute">(due: ${esc(next.due)})</span>` : ''}` : 'End of course');
  root.querySelectorAll('[data-fill="vocab"]').forEach(el => renderTerms(el, keyTerms));
}

/* === KEY TERMS === flip cards for a lecture's glossary topics (sessions[].terms) and any
   extra words it teaches (sessions[].extra_terms). The grid is .vocab.terms in deck.css;
   data-n picks the columns. Icons are used when the deck defines the symbol.
   Long texts get a slightly smaller size (.longtext) so they stay inside the card. */
const TERM_ICONS = {
  'Anthropocene': ['factory', 'bad'], 'Earth as a System': ['earth', 'green'], 'Feedback Loop': ['cycle', 'sky'],
  'Economic Decisions': ['coins', 'gold'], 'Externality': ['factory', 'bad'], 'Trade-off': ['scale', 'sky'],
  'Tragedy of the Commons': ['fish', 'bad'], 'Collective Action': ['users', 'green'], 'Intrinsic Value': ['leaf', 'green'],
  'Utilitarian Value': ['coins', 'gold'], 'Wicked Problems': ['alert', 'bad'], 'Resilience': ['waves', 'gold'],
  'SETs (Socio-Ecological-Technological Systems)': ['layers', 'sky'],
  'Ecosystem Services': ['leaf', 'green'], 'Planetary Boundaries': ['globe', 'sky'], 'Biodiversity and Its Drivers': ['paw', 'gold'],
  'Pollution Types': ['factory', 'bad'], 'Ozone Types': ['shield', 'green'], 'Acid Rain': ['rain', 'gold'], 'Urban Heat Island': ['thermo', 'bad'],
  'Soil Erosion': ['rain', 'bad'], 'Watershed': ['drop', 'sky'], 'Eutrophication': ['waves', 'green'],
  'Systems Thinking': ['cycle', 'sky'], 'Threshold': ['gauge', 'gold'], 'Tipping Point': ['alert', 'bad'],
  'Lithosphere': ['mountain', 'sky'], 'Land Use Change': ['city', 'gold'], 'Regeneration': ['sprout', 'green'],
  'Stocks and Flows': ['drop', 'sky'], 'Feedback Loops': ['loop', 'gold'], 'Leverage Point': ['alert', 'green'],
  'Causal Loop Diagram': ['cycle', 'sky'], 'Systems Mapping': ['map', 'green'], 'Biogeochemical Cycle': ['cycle', 'green'],
  'Nitrogen Cycle': ['sprout', 'gold'], 'Phosphorus Cycle': ['mountain', 'sky'], 'Reservoir': ['drop', 'sky'],
  'Flux': ['wind', 'gold'], 'Source': ['factory', 'bad'], 'Sink': ['sprout', 'green'], 'Residence Time': ['timer', 'gold'],
  'Carbon Cycle': ['cycle', 'green'], 'Carbon Emissions': ['cloud', 'bad'], 'Greenhouse Gases': ['cloud', 'gold'],
  'Greenhouse Effect': ['sun', 'gold'], 'Climate Drivers and Impacts': ['thermo', 'bad'],
  'Mitigation': ['factory', 'green'], 'Adaptation': ['shield', 'gold'], 'Adaptive Capacity': ['cycle', 'sky'], 'Precautionary Principle': ['alert', ''],
  'Food Systems': ['cycle', 'sky'], 'Food Security and Sovereignty': ['shield', 'gold'], 'Agricultural Intensification': ['tractor', 'green'], 'Regenerative Agriculture': ['sprout', 'green'],
  'Food-Energy-Water Nexus': ['cycle', 'sky'], 'Coupled Systems': ['loop', 'green'], 'Fossil Fuel': ['flame', 'bad'], 'Energy Return on Investment (EROI)': ['gauge', 'green'],
  'Renewable Energy': ['sun', 'gold'], 'Energy Transition': ['cycle', 'sky'], 'Energy Efficiency': ['gauge', 'green'], 'Decarbonization': ['cloud', 'bad'],
  'Urban Ecology': ['tree', 'green'], 'Sustainable Cities': ['building', 'sky'],
  'Environmental Health': ['heart', 'green'], 'Epidemiology': ['users', 'sky'], 'Toxicology': ['alert', 'gold'], 'Hazard': ['flame', 'bad'],
  'Vulnerability': ['home', 'sky'], 'Risk': ['gauge', 'green'], 'Cascading Risk': ['waves', 'bad'], 'Environmental Equity': ['scale', 'green'],
  'Environmental Justice': ['scale', 'gold'], 'Distributive and Substantive Justice': ['users', 'sky'], 'Community Resilience': ['waves', 'green'],
  'Indigenous Knowledge': ['users', 'green'], 'Traditional Ecological Knowledge': ['leaf', 'sky'], 'Biocultural Diversity': ['globe', 'gold'], 'Genetic Diversity': ['cycle', 'green'],
  'Behavioral Economics': ['scale', 'gold'], 'Incentive': ['coins', 'sky'], 'Ecosystem Valuation': ['leaf', 'green'],
  'Institution': ['building', 'gold'], 'Governance': ['map', 'sky'], 'Property Rights': ['home', 'green'], 'Regulation': ['scale', 'sky'],
  'Public Policy': ['book', 'green'], 'Stakeholder': ['users', 'gold'], 'Adaptive Governance': ['cycle', 'sky'], 'Sustainable Transition': ['trend', 'green'],
};
export function renderTerms(el, terms) {
  el.classList.add('terms');
  el.dataset.n = terms.length;
  el.innerHTML = terms.map(t => {
    const name = t.term.replace(/ \((introduced|expanded)\)$/, '');
    const [want, tone] = TERM_ICONS[name] || ['book', ''];
    const id = [want, 'book'].find(x => document.getElementById(`i-${x}`));
    const ico = id ? `<span class="ico sm ${tone}"><svg aria-hidden="true"><use href="#i-${id}"/></svg></span>` : '';
    return `
    <div class="vcard" tabindex="0" role="button" aria-label="${esc(name)}: show example">
      <div class="in">
        <div class="f${t.definition.length > 175 ? ' longtext' : ''}"><h4${ico ? ' class="ih"' : ''}>${ico}<span>${esc(name)}</span></h4><p>${esc(t.definition)}</p><span class="hint">Tap for example</span></div>
        <div class="b${t.example.length + t.significance.length > 300 ? ' longtext' : ''}"><h4>Example</h4><p>${esc(t.example)}</p><p class="why"><b>Why it matters:</b> ${esc(t.significance)}</p></div>
      </div>
    </div>`;
  }).join('');
  el.querySelectorAll('.vcard').forEach(c => {
    const flip = () => c.classList.toggle('flip');
    c.addEventListener('click', flip);
    c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); flip(); } });
  });
}
