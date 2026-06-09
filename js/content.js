/**
 * ═══════════════════════════════════════════════════════════════
 *  WEDDING INVITATION — EDIT YOUR TEXT HERE
 * ═══════════════════════════════════════════════════════════════
 *
 *  Change any value below, save this file, then refresh your browser.
 *  Use \n inside strings for line breaks (shown as new lines on the site).
 *
 *  Wedding date for countdown: weddingDate.iso (YYYY-MM-DDTHH:MM:SS)
 */

window.WEDDING_CONTENT = {

  // ── Couple names ─────────────────────────────────────────────
  couple: {
    name1: 'Victoria',
    name2: 'James',
    monogram1: 'V',           // envelope monogram (first letter)
    monogram2: 'J',           // envelope monogram (second letter)
    waxSeal: 'V & J',         // text on the wax seal
  },

  // ── Page title (browser tab) ─────────────────────────────────
  meta: {
    title: 'Victoria & James | Wedding Invitation',
    description: 'Victoria & James — Wedding Invitation. Join us as we celebrate our love.',
  },

  // ── Wedding date ─────────────────────────────────────────────
  weddingDate: {
    iso: '2026-06-14T16:00:00',                        // countdown timer
    heroLine1: 'Saturday, the Fourteenth of June',
    heroLine2: 'Two Thousand Twenty-Six',
    footer: 'June 14, 2026',
  },

  // ── Envelope (opening screen) ────────────────────────────────
  envelope: {
    letterPreview: 'You are cordially invited',
    clickPrompt: 'Click to open envelope',
  },

  // ── Main invitation (hero) ───────────────────────────────────
  hero: {
    eyebrow: 'Together with their families',
    tagline: 'request the pleasure of your company\nat the celebration of their marriage',
  },

  // ── Navigation menu labels ─────────────────────────────────────
  nav: [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Our Story' },
    { id: 'details', label: 'Details' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'dress-code', label: 'Dress Code' },
    { id: 'rsvp', label: 'RSVP' },
  ],

  // ── Our Love Story ───────────────────────────────────────────
  story: {
    title: 'Our Love Story',
    chapters: [
      {
        year: '2019',
        heading: 'How We Met',
        text: "A chance encounter at a mutual friend's garden party in Charleston blossomed into hours of conversation beneath the stars. Victoria was reading poetry; James was pretending to understand it. Love found us anyway.",
      },
      {
        year: '2022',
        heading: 'The Proposal',
        text: "On a quiet autumn evening at the vineyard where we shared our first date, James knelt among the vines and asked the question we'd both been waiting for. She said yes before he finished asking.",
      },
      {
        year: '2026',
        heading: 'Forever Begins',
        text: 'Surrounded by lace, candlelight, and the people we cherish most, we will pledge our hearts to one another — and begin the most beautiful chapter of our story.',
      },
    ],
  },

  // ── Wedding details ──────────────────────────────────────────
  details: {
    title: 'Wedding Details',
    cards: [
      {
        icon: '✦',
        heading: 'Ceremony',
        time: "Four o'clock in the afternoon",
        venue: "St. Mary's Chapel",
        address: '124 Garden Lane\nCharleston, South Carolina',
      },
      {
        icon: '❧',
        heading: 'Reception',
        time: 'Following the ceremony',
        venue: 'The Magnolia Estate',
        address: '88 Rosewood Drive\nCharleston, South Carolina',
      },
      {
        icon: '♡',
        heading: 'Accommodations',
        time: 'Room block available',
        venue: 'The Charleston Grand Hotel',
        address: 'Mention "Victoria & James Wedding"\nwhen booking by May 1st',
      },
    ],
    mapLabel: 'Charleston, South Carolina',
    mapUrl: 'https://maps.google.com/?q=Charleston+South+Carolina',
    mapButton: 'View on Map',
  },

  // ── Day-of schedule ──────────────────────────────────────────
  schedule: {
    title: 'Day of Events',
    events: [
      {
        time: '3:00 PM',
        datetime: '2026-06-14T15:00',
        heading: 'Guest Arrival',
        text: 'Please be seated by 3:45 PM. Ushers will guide you to your place.',
      },
      {
        time: '4:00 PM',
        datetime: '2026-06-14T16:00',
        heading: 'Wedding Ceremony',
        text: "An intimate ceremony at St. Mary's Chapel.",
      },
      {
        time: '5:00 PM',
        datetime: '2026-06-14T17:00',
        heading: 'Cocktail Hour',
        text: 'Champagne, canapés, and garden strolls at the Magnolia Estate.',
      },
      {
        time: '6:00 PM',
        datetime: '2026-06-14T18:00',
        heading: 'Dinner & Dancing',
        text: 'A seated dinner followed by dancing under the stars.',
      },
      {
        time: '11:00 PM',
        datetime: '2026-06-14T23:00',
        heading: 'Grand Send-Off',
        text: 'Sparkler exit — a luminous farewell to end the evening.',
      },
    ],
  },

  // ── Dress code ───────────────────────────────────────────────
  dressCode: {
    title: 'Dress Code',
    heading: 'Black Tie Optional',
    description: 'We invite you to dress in your finest evening attire. Think timeless elegance — floor-length gowns, tailored suits, and refined accessories.',
    note: 'Please avoid wearing white or ivory, as these shades are reserved for the bride.',
    colors: [
      { hex: '#5C1A2E', name: 'Burgundy' },
      { hex: '#FDF8F3', name: 'Ivory' },
      { hex: '#C9A962', name: 'Gold' },
      { hex: '#2C1810', name: 'Espresso' },
      { hex: '#8B7355', name: 'Champagne' },
    ],
  },

  // ── RSVP ─────────────────────────────────────────────────────
  rsvp: {
    title: 'RSVP',
    deadline: 'May 1st, 2026',
    deadlinePrefix: 'Kindly respond by',
    submitButton: 'Send RSVP',
    successTitle: 'Thank You!',
    successMessage: 'Your response has been received. We cannot wait to celebrate with you.',
    form: {
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'your@email.com',
      attendingLegend: 'Will you be attending?',
      attendingYes: 'Joyfully accepts',
      attendingNo: 'Regretfully declines',
      guestsLabel: 'Number of Guests',
      guestOptions: ['1 Guest', '2 Guests', '3 Guests', '4 Guests'],
      dietaryLabel: 'Dietary Restrictions',
      dietaryPlaceholder: 'Please let us know of any allergies or dietary needs',
      messageLabel: 'Message for the Couple',
      messagePlaceholder: 'Share your well wishes (optional)',
    },
  },

  // ── Footer ───────────────────────────────────────────────────
  footer: {
    quote: '"Love recognizes no barriers."',
  },

};
