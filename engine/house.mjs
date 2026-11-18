// The plan of the new public house: rooms, the doorways to the other two houses,
// the menu, a visitor's first five minutes, and the four phases from the brief.

export const ROOMS = [
  {
    id: 'threshold', name: 'The Threshold', menu: 'Home', phase: 1,
    holds: 'One welcome, one sentence about the work, and three doorways: Learn, Be guided, Gather. The free three-lesson introduction to Eco-Christed Living waits here.',
    wix: ['Wix Editor sections', 'Wix Forms sign-up', 'Wix Automations: welcome and gift emails'],
    furniture: ['Change the words, photographs and order of the doorways', 'Feature a different offering each season', 'Edit the welcome and gift emails'],
    doorway: 'Choose a doorway, or take the free lessons',
  },
  {
    id: 'school', name: 'The School of Light', menu: 'Learn', phase: 2,
    holds: 'The digital university of Eco-Christed Living. One page per course, each saying who it is for, what is inside, the price and when it opens. The Living Root Scholarship lives here too.',
    wix: ['CMS collection "Courses" with one page design', 'YouTube embeds', 'Wix Forms scholarship application'],
    furniture: ['Add a course by adding one row; its page appears on its own', 'Open or close enrollment with one field', 'Reorder the catalog'],
    doorway: 'Enroll: the button opens the course in SkillSpring',
  },
  {
    id: 'seminary', name: 'The Yellow Envelope Seminary', menu: 'Learn', phase: 2,
    holds: 'The correspondence mystery school: the years of study laid out, what arrives in each goldenrod envelope, and how enrollment and the student agreement work.',
    wix: ['Seminary pages in the Editor', 'Wix Forms enrollment with a required "I have read and agree" box', 'Monthly payment through Wix (Stores subscription or Pricing Plans, to match how you bill today)'],
    furniture: ['Edit each year of the curriculum', 'Describe this month’s envelope', 'Change the agreement text; every signed copy stays in your submissions'],
    doorway: 'Enroll: agree, then pay through Stripe',
  },
  {
    id: 'guidance', name: 'The Reflecting Room', menu: 'Guidance', phase: 3,
    holds: 'SoulMirror Guidance, the Living Earth Remembrance Immersion and the Free Soul Connection Call, each with its length, price and what to expect, booked on the page.',
    wix: ['Wix Bookings services paid through Stripe', 'Zoom connected for online sessions', 'Booking confirmations and reminders'],
    furniture: ['Change hours, prices and session lengths', 'Add or pause a service', 'Edit the confirmation and reminder emails'],
    doorway: 'Book: choose a time and pay',
  },
  {
    id: 'gatherings', name: 'The Gathering Circle', menu: 'Gatherings', phase: 3,
    holds: 'Public workshops, ceremonies and online gatherings, with tickets.',
    wix: ['Wix Events with ticketing', 'Zoom for online events'],
    furniture: ['Copy a past event to make the next one', 'Change ticket types and limits'],
    doorway: 'Reserve a ticket',
  },
  {
    id: 'shop', name: 'The Sanctuary Shop', menu: 'Apothecary', phase: 2,
    holds: 'Handmade by Telu’an Veyar as its own featured collection, then ritual tools, apothecary supplies, books, and downloads: PDFs, e-books and recorded workshops.',
    wix: ['Wix Stores paid through Stripe', 'CSV import for the AzureGreen catalog', 'Digital products for downloads', 'Shipping by weight'],
    furniture: ['Add, hide or re-price products', 'Feature a different handmade piece', 'Re-import an updated AzureGreen file'],
    doorway: 'Add to cart and check out',
  },
  {
    id: 'library', name: 'The Library', menu: 'Library', phase: 3,
    holds: 'The journal by category, the knowledge catalog of questions and answers, and the policies in plain words.',
    wix: ['Wix Blog with categories', 'CMS collection "Questions" for the answers page', 'Wix AI site chat answering from these pages, if you want it'],
    furniture: ['Write and schedule posts', 'Turn a real student question into a new answer'],
    doorway: 'Read, then follow the link inside each answer',
  },
  {
    id: 'hearth', name: 'The Hearth', menu: 'Library', phase: 3,
    holds: 'A Circle of Light podcast, the TV channel, interviews, articles and talks, searchable in one place.',
    wix: ['CMS collection "Media" with filters', 'YouTube embeds'],
    furniture: ['Add an appearance as one row', 'Feature the newest episode'],
    doorway: 'Listen, watch, or subscribe',
  },
  {
    id: 'study', name: 'The Owner’s Study', menu: 'Your dashboard', phase: 4,
    holds: 'Where you change everything above without code: orders, bookings, events, signed agreements, the CMS, SEO settings and the AI visibility report.',
    wix: ['Wix dashboard', 'SEO settings and Google Search Console', 'AI Visibility Overview (Premium plan)'],
    furniture: ['Every room in this house'],
    doorway: 'A written owner’s guide, one page per room',
  },
];

export const DOORWAYS = [
  { id: 'withme', name: 'WithMe', role: 'The inner house', holds: 'Your member community, membership tiers, live classes and coaching. Already built; the new site opens a door to it and rebuilds nothing.' },
  { id: 'skillspring', name: 'SkillSpring', role: 'The classroom', holds: 'Coursework, student progress and certificates. Every course page on Wix ends at its SkillSpring door.' },
  { id: 'stripe', name: 'Stripe', role: 'The gate', holds: 'Every payment: the shop, sessions, gatherings and Seminary enrollment.' },
];

// Every parent is a real page, so nothing in the menu leads to "#".
export const NAV = [
  { label: 'Learn', room: 'school', children: ['The School of Light', 'Yellow Envelope Seminary', 'All courses', 'Living Root Scholarship'] },
  { label: 'Guidance', room: 'guidance', children: ['SoulMirror Guidance', 'Living Earth Remembrance Immersion', 'Free Soul Connection Call'] },
  { label: 'Gatherings', room: 'gatherings', children: ['Upcoming gatherings', 'Recorded workshops'] },
  { label: 'Apothecary', room: 'shop', children: ['Handmade by Telu’an Veyar', 'Ritual tools', 'Apothecary supplies', 'Books', 'Downloads'] },
  { label: 'Library', room: 'library', children: ['Journal', 'Questions and answers', 'A Circle of Light podcast', 'Media and press'] },
  { label: 'About', room: 'threshold', children: ['Telu’an Veyar', 'Eco-Christed Living', 'Contact'] },
];
export const NAV_DOORS = [
  { label: 'Community', to: 'withme' },
  { label: 'Student sign-in', to: 'skillspring' },
];

// The menu on the current site, as read on 18 November 2026.
export const CURRENT_MENU = {
  items: ['Home', 'About', 'Eco-Christed Living', 'Our Schools', 'Our Courses', 'Our Services', 'The Circle of Light', 'A Circle of Light Podcast', 'The Sanctuary Shop', 'Free Soul Connection Call', 'Forest therapeutics Hub', 'Payment Options', 'Appointments', 'Telu’an Veyar', 'Living Root Scholarship', 'More'],
  toHash: ['Our Schools', 'Our Courses', 'Our Services', 'More'],
};

export const FEELINGS = ['Safe', 'Grounded', 'Remembered', 'Connected'];

export const JOURNEY = {
  start: [
    { at: '0:00', feel: 'Safe', title: 'Arrives', text: 'From a podcast episode, an AI answer or a search, straight onto the page for what they asked about.' },
    { at: '0:20', feel: 'Grounded', title: 'Settles', text: 'One unhurried sentence and a forest photograph. No pop-up on a first visit, and nothing on the phone jumps while it loads.' },
    { at: '1:00', feel: 'Remembered', title: 'Is met', text: 'Your face and a short welcome in your voice: nothing here needs fixing; it is a remembering.' },
    { at: '2:00', feel: 'Remembered', title: 'Chooses a doorway', text: 'Learn, Be guided, or Gather. Plain words, one click.' },
  ],
  paths: {
    learn: {
      label: 'Learn',
      steps: [
        { at: '2:30', feel: 'Remembered', title: 'Reads a course page', text: 'Who it is for, what is inside, the price, and when it opens.' },
        { at: '4:00', feel: 'Connected', title: 'Takes the free lessons', text: 'The three-lesson introduction arrives by email a moment later.' },
        { at: '5:00', feel: 'Connected', title: 'Enrolls', text: 'Agrees to the student agreement, pays through Stripe, and steps into the course in SkillSpring.' },
      ],
    },
    guided: {
      label: 'Be guided',
      steps: [
        { at: '2:30', feel: 'Remembered', title: 'Reads about SoulMirror', text: 'What a session is like, how long it lasts, what it costs, how online sessions work.' },
        { at: '4:00', feel: 'Connected', title: 'Picks a time', text: 'Sees the open times and chooses one.' },
        { at: '5:00', feel: 'Connected', title: 'Books', text: 'Pays, and the confirmation brings the Zoom link; a reminder comes before the session.' },
      ],
    },
    gather: {
      label: 'Gather',
      steps: [
        { at: '2:30', feel: 'Remembered', title: 'Finds a gathering', text: 'An upcoming online circle, then the handmade collection in the shop.' },
        { at: '4:00', feel: 'Connected', title: 'Reserves a seat', text: 'A ticket and a Zoom link arrive by email.' },
        { at: '5:00', feel: 'Connected', title: 'Brings something home', text: 'A handmade piece or a book, shipped; or a recorded workshop to download.' },
      ],
    },
  },
};

export function journey(path) {
  const p = JOURNEY.paths[path];
  if (!p) throw new Error(`Unknown path ${path}`);
  return [...JOURNEY.start, ...p.steps];
}

// The four phases exactly as the brief groups them.
export const PHASES = [
  { n: 1, title: 'The frame and the front door', items: ['Site architecture and the menu', 'The landing page and the enrollment doorway', 'Owner access set up from day one'] },
  { n: 2, title: 'The schools, the offerings and the shop', items: ['A page for each school, course and service', 'Wix Stores on Stripe, with the handmade collection', 'AzureGreen CSV import and the dropship workflow', 'Doorways to WithMe and SkillSpring, and the gated areas'] },
  { n: 3, title: 'The living rooms', items: ['Bookings and Events with Zoom', 'Media center and blog', 'YouTube video throughout', 'Protected downloads by access level'] },
  { n: 4, title: 'The quiet systems and the keys', items: ['Automations and signed agreements', 'Global SEO and Search Console', 'AI discoverability and the knowledge catalog', 'Domain and business email', 'Content migration and the owner’s guide'] },
];
