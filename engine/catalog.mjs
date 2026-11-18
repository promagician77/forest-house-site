// The knowledge catalog: each offering as it reads on public pages today, what disagrees,
// and the structured data and llms.txt drafted from it. Every summary is a draft for
// Telu'an Veyar to rewrite in their own voice; prices come only from published pages.

export const SITE = 'https://foresttherapeutics.us';
export const CHECKED = '2026-11-18';

export const SOURCES = {
  home: { label: 'the home page', url: `${SITE}/` },
  about: { label: 'the About page', url: `${SITE}/about` },
  terms: { label: 'the Terms and Conditions', url: `${SITE}/terms-and-conditions` },
  voyage: { label: 'the VoyageOhio interview (May 14, 2026)', url: null },
};

const OPENING = { text: 'Opening October 31, 2026, as a Founding Year', date: '2026-10-31', tense: 'future', source: 'home' };

export const OFFERINGS = [
  {
    id: 'school-of-light', kind: 'school', name: 'The School of Light', path: '/the-school-of-light',
    summary: 'A digital university of Eco-Christed Living, with courses and a membership community.',
    dates: [OPENING], prices: [],
  },
  {
    id: 'seminary', kind: 'school', name: 'Yellow Envelope Seminary', path: '/yellow-envelope-seminary',
    summary: 'A correspondence mystery school: initiatory lessons arrive by post, a goldenrod envelope at a time.',
    dates: [OPENING], prices: [{ key: 'lesson', label: 'Pay per lesson (no amount shown)', amount: null, source: 'home' }],
  },
  {
    id: 'sovereign-signal', kind: 'course', name: 'The Sovereign Signal Framework', path: '/courses/sovereign-signal-framework',
    summary: 'A strand of the School of Light that explores AI as a tool for self-discovery.',
    dates: [OPENING], prices: [],
  },
  {
    id: 'living-signal', kind: 'course', name: 'The Living Signal', path: '/courses/the-living-signal',
    summary: 'A School of Light course, opening winter 2026.',
    dates: [{ text: 'Opening winter 2026', date: null, tense: 'future', source: 'home' }], prices: [],
  },
  {
    id: 'thirteen-moons', kind: 'course', name: '13 Moons of Remembrance', path: '/courses/13-moons-of-remembrance',
    summary: 'A School of Light course; the first card, the Fool, is free to begin with.',
    dates: [OPENING], prices: [{ key: 'first-card', label: 'First card (the Fool)', amount: 0, source: 'home' }],
  },
  {
    id: 'eco-christed-intro', kind: 'course', name: 'What Is Eco-Christed Living?', path: '/eco-christed-living',
    summary: 'A free three-lesson introduction to Eco-Christed Living.',
    dates: [], prices: [{ key: 'intro', label: 'Three lessons', amount: 0, source: 'home' }],
  },
  {
    id: 'soulmirror', kind: 'service', name: 'SoulMirror Guidance', path: '/soulmirror-guidance',
    summary: 'Private guidance sessions, from a first reflection to a six-session path.',
    dates: [],
    prices: [
      { key: 'first', label: 'First Reflection, 60 minutes', amount: 296, minutes: 60, source: 'about' },
      { key: 'deep', label: 'Deep Reflection, 90 minutes', amount: 444, minutes: 90, source: 'about' },
      { key: 'threshold', label: 'The Threshold, 3 sessions', amount: 1332, source: 'about' },
      { key: 'path', label: 'The SoulMirror Embodiment Path, 6 sessions', amount: 1776, source: 'about' },
      { key: 'first', label: 'Welcome session, 45 minutes', amount: 111, minutes: 45, source: 'voyage' },
      { key: 'deep', label: 'Session, 90 minutes', amount: 222, minutes: 90, source: 'voyage' },
    ],
  },
  {
    id: 'immersion', kind: 'service', name: 'Living Earth Remembrance Immersion', path: '/living-earth-immersion',
    names: ['Living Earth Immersion', 'Living Earth Remembrance Immersion', 'Living Earth Remembrance Immersions'],
    summary: 'A nature-based remembrance immersion with the living Earth.',
    dates: [],
    prices: [
      { key: 'immersion', label: 'The immersion', amount: 1111, source: 'about' },
      { key: 'immersion', label: 'The immersion', amount: 333, source: 'voyage' },
    ],
  },
  {
    id: 'connection-call', kind: 'service', name: 'Free Soul Connection Call', path: '/free-soul-connection-call',
    summary: 'A free first call.',
    dates: [], prices: [{ key: 'call', label: 'The call', amount: 0, source: 'home' }],
  },
  {
    id: 'podcast', kind: 'podcast', name: 'A Circle of Light: Voices of the New Earth', path: '/a-circle-of-light-podcast',
    summary: 'Conversations from the New Earth, with new episodes on several platforms.',
    dates: [], prices: [],
  },
  {
    id: 'circle', kind: 'membership', name: 'The Circle of Light', path: '/the-circle-of-light',
    summary: 'A free circle to join, with a supported membership for those who want to give.',
    dates: [],
    prices: [
      { key: 'entry', label: 'Entry', amount: 0, source: 'home' },
      { key: 'supported', label: 'Supported membership, per month', amount: 7, source: 'home' },
    ],
  },
  {
    id: 'scholarship', kind: 'fund', name: 'Living Root Scholarship', path: '/living-root-scholarship',
    summary: 'Help for those who cannot afford a service or course, funded by gifts of any size to the Living Root Fund.',
    dates: [], prices: [],
  },
];

// Draft answers for the knowledge catalog. Each names the public page it rests on.
export const QUESTIONS = [
  { q: 'Is this a religion?', a: 'No. Christ Consciousness is held here as a living frequency within each person, not as a religious belief.', source: 'voyage' },
  { q: 'Where do my courses happen?', a: 'Each course is described on this site. The coursework, your progress and your certificates are in SkillSpring, and live community classes are in WithMe.', source: null },
  { q: 'Can I return something I bought?', a: 'Sales are final, except physical shop items such as incense, oils, statues and books, which can be returned within 7 days. The Terms and Conditions give the details.', source: 'terms' },
  { q: 'What if I need to cancel an in-person session?', a: 'In-person sessions need 48 hours’ notice to cancel. The Terms and Conditions give the details.', source: 'terms' },
  { q: 'Is there help if I cannot afford a session or course?', a: 'Yes. The Living Root Scholarship offers financial help, funded by gifts of any size to the Living Root Fund.', source: 'about' },
];

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const money = (n) => (n === 0 ? 'free' : `$${n.toLocaleString('en-US')}`);

// What a careful reader would notice, as of a given day.
export function reviewNotes(o, today = CHECKED) {
  const notes = [];
  const byKey = new Map();
  for (const p of o.prices) if (p.amount != null) {
    if (!byKey.has(p.key)) byKey.set(p.key, []);
    byKey.get(p.key).push(p);
  }
  for (const list of byKey.values()) {
    const sources = new Set(list.map((p) => p.source));
    const amounts = new Set(list.map((p) => p.amount));
    if (sources.size > 1 && amounts.size > 1) {
      notes.push({
        code: 'price-differs',
        text: list.map((p) => `${cap(SOURCES[p.source].label)} lists ${money(p.amount)} for "${p.label}"`).join('; ') + '.',
      });
    }
  }
  for (const d of o.dates) {
    if (d.tense === 'future' && d.date && d.date < today) {
      notes.push({ code: 'date-passed', text: `${cap(SOURCES[d.source].label)} still says "${d.text}".` });
    }
  }
  if (o.names && o.names.length > 1) notes.push({ code: 'many-names', text: `Appears under ${o.names.length} names on the home page: ${o.names.join(', ')}.` });
  if (o.kind === 'service' && !o.prices.some((p) => p.source === 'home' && p.amount != null)) notes.push({ code: 'no-price-on-home', text: 'No price on the home page.' });
  return notes;
}

// Prices worth publishing in a draft: those on the site's own pages, never the interview.
export const sitePrices = (o) => o.prices.filter((p) => p.amount != null && p.source !== 'voyage');

const ORG_ID = `${SITE}/#organization`;
const PERSON_ID = `${SITE}/teluan-veyar#person`;
const offer = (p, url) => ({ '@type': 'Offer', name: p.label, price: p.amount.toFixed(2), priceCurrency: 'USD', url });

export function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': ORG_ID,
    name: 'Forest Therapeutics',
    legalName: 'Forest Therapeutics LLC',
    url: `${SITE}/`,
    email: 'connect@foresttherapeutics.us',
    founder: { '@id': PERSON_ID },
    subOrganization: OFFERINGS.filter((o) => o.kind === 'school').map((o) => ({ '@id': `${SITE}${o.path}#school` })),
    sameAs: ['https://www.instagram.com/foresttherapeutics', 'https://www.tiktok.com/@foresttherapeutics', 'https://www.youtube.com/@ForestTherapeutics'],
    knowsAbout: ['Forest therapy', 'Embodiment', 'Earth-based spirituality', 'Eco-Christed Living', 'Christ Consciousness'],
  };
}

export function person() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Telu’an Veyar',
    jobTitle: 'Founder',
    url: `${SITE}/teluan-veyar`,
    worksFor: { '@id': ORG_ID },
  };
}

export function jsonld(o) {
  const url = `${SITE}${o.path}`;
  const base = { '@context': 'https://schema.org', name: o.name, description: o.summary, url };
  const prices = sitePrices(o);
  switch (o.kind) {
    case 'school':
      return { ...base, '@type': 'EducationalOrganization', '@id': `${url}#school`, parentOrganization: { '@id': ORG_ID }, founder: { '@id': PERSON_ID } };
    case 'course': {
      const c = { ...base, '@type': 'Course', provider: { '@id': `${SITE}/the-school-of-light#school` }, inLanguage: 'en' };
      if (prices.length) c.offers = prices.map((p) => offer(p, url));
      c.hasCourseInstance = [{ '@type': 'CourseInstance', courseMode: 'online', instructor: { '@id': PERSON_ID } }];
      return c;
    }
    case 'service': {
      const s = { ...base, '@type': 'Service', provider: { '@id': ORG_ID }, areaServed: 'Worldwide' };
      if (prices.length) s.offers = prices.map((p) => offer(p, url));
      return s;
    }
    case 'podcast':
      return { ...base, '@type': 'PodcastSeries', author: { '@id': PERSON_ID }, publisher: { '@id': ORG_ID } };
    case 'membership':
      return { ...base, '@type': 'Service', serviceType: 'Membership community', provider: { '@id': ORG_ID }, offers: prices.map((p) => offer(p, url)) };
    case 'fund':
      return { ...base, '@type': 'WebPage', about: { '@type': 'Thing', name: 'Scholarship' }, publisher: { '@id': ORG_ID } };
    default:
      throw new Error(`No structured data for kind ${o.kind}`);
  }
}

export function faqPage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE}/questions`,
    mainEntity: QUESTIONS.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
}

export function allJsonld() {
  return [
    { id: 'organization', type: 'EducationalOrganization', data: organization() },
    { id: 'person', type: 'Person', data: person() },
    ...OFFERINGS.map((o) => ({ id: o.id, type: jsonld(o)['@type'], data: jsonld(o) })),
    { id: 'faq', type: 'FAQPage', data: faqPage() },
  ];
}

// llms.txt in the llmstxt.org shape: a title, a one-paragraph summary, then sections of links.
export function llmsTxt() {
  const line = (o) => `- [${o.name}](${SITE}${o.path}): ${o.summary}`;
  const group = (title, kinds) => [`## ${title}`, ...OFFERINGS.filter((o) => kinds.includes(o.kind)).map(line), ''];
  return [
    '# Forest Therapeutics',
    '',
    '> Forest Therapeutics LLC, founded by Telu’an Veyar, is home to The School of Light and the Yellow Envelope Seminary: forest therapy, embodiment, earth-based spirituality and Eco-Christed Living, taught online and by post to students anywhere.',
    '',
    ...group('Schools', ['school']),
    ...group('Courses', ['course']),
    ...group('Sessions', ['service']),
    ...group('Community and listening', ['membership', 'podcast', 'fund']),
    '## Answers and policies',
    `- [Questions and answers](${SITE}/questions): plain answers about the work, courses, sessions and the shop`,
    `- [Terms and Conditions](${SITE}/terms-and-conditions): sales, returns, cancellations`,
    '',
  ].join('\n');
}
