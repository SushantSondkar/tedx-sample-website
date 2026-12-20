/**
 * TEDxKKWIEER — Single Source of Truth
 * -------------------------------------------------------------------------
 * Edit ONLY this file to update the website for the next edition.
 *
 * Optional / hidden-until-filled fields:
 * - edition.confirmedAttendeeCount : Set to a verified number (e.g. 1000) to show
 *   attendance in the Hero pill and About stats. Leave `null` to hide it.
 * - contact.email                  : Leave empty ('') to hide the email row.
 * - contact.phones                 : Leave empty ([]) to hide phone rows.
 * - contact.socials[i].href        : Leave empty ('') to hide that social icon.
 * - venue.mapUrl                   : Leave empty ('') to hide the map link.
 * - hero.externalTicketUrl         : Set to a live ticketing URL when registrations open.
 * - speakers[i].youtubeId          : Leave `null` until the talk video is published.
 *
 * Schedule timings in `timeline` are illustrative defaults — verify exact times
 * before republishing for a future edition.
 */

export const eventConfig = {
  brand: {
    prefix: 'TEDx',
    suffix: 'KKWIEER',
    fullName: 'TEDxKKWIEER 2026',
    tagline: 'Ideas change everything',
  },

  edition: {
    year: '2026',
    number: '2026 Edition',
    eventType: 'University Event',
    themeWord: 'SANKALP',
    themeTitle: 'Sankalp',
    themeDevanagari: 'संकल्प',
    themeSubtitle: 'The Flame of Resolution',
    // ISO 8601 date-time in IST (+05:30). Update for the next edition countdown.
    targetDateIso: '2026-03-18T09:00:00+05:30',
    dateLabel: '18 March 2026',
    shortDate: '18 Mar 2026',
    timeLabel: '9:00 AM – 3:00 PM IST',
    shortTime: '9 AM – 3 PM',
    // Set to a verified integer (e.g. 1000) to display attendance count; null hides it.
    confirmedAttendeeCount: null,
    attendeeSuffix: '+',
    nextEditionLabel: 'Next edition date coming soon',
    nextEditionNote:
      'Applications for speakers, volunteers, and partners for the upcoming edition will open shortly. Share your details below to stay in the loop.',
  },

  venue: {
    short: 'KKWIEER, Nashik',
    name: 'K. K. Wagh Institute of Engineering Education and Research',
    addressLines: [
      'Hirabai Haridas Vidyanagari, Amrutdham, Panchavati',
      'Nashik, Maharashtra 422003, India',
    ],
    mapLabel: 'Open in Maps',
    mapUrl: '', // Fill with Google Maps URL to show link
  },

  hero: {
    primaryCta: { label: 'Watch the talks', href: '#talks' },
    secondaryCta: { label: 'Nominate a speaker', href: '#connect' },
    externalTicketUrl: '',
  },

  links: {
    playlistUrl: 'https://youtube.com/playlist?list=PLSw1ewuKUuZU',
    officialTedUrl: 'https://www.ted.com/tedx/events/67197',
  },

  about: {
    themeQuote: 'The shift from asking "What if?" to committing to "How?"',
    themeDescription:
      'Sankalp is a powerful inner decision to act, persevere and stay committed even in the face of challenges. It is a promise made to oneself to move forward with purpose. Like a flame that begins small and grows brighter, this resolve helps people overcome obstacles and turn ideas into action.',
    highlights: [
      'Opening ceremony with Param Vir Chakra awardee Captain Yogendra Singh Yadav',
      'Live music performance by Avadhoot Gandhi and team',
      'Student music and dance performances across the day',
      'RED FM as official radio partner',
    ],
    whatIsTedx: {
      title: 'What is TEDx?',
      body: 'In the spirit of ideas worth spreading, TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. At a TEDx event, TED Talks video and live speakers combine to spark deep discussion and connection. The "x" means an independently organized TED event operating under a license from TED.',
    },
    // Speaker count is derived directly from `speakers.length` in AboutBento.jsx
    // so it can never fall out of sync. Attendee stat renders only when
    // `edition.confirmedAttendeeCount` is set above.
    staticStats: [
      { value: 1, suffix: '', label: 'Focused Day', note: 'Full stage experience' },
      { value: 6, suffix: ' hrs', label: '9 AM – 3 PM IST', note: 'Talks & live performances' },
    ],
  },

  speakers: [
    {
      id: 'yogendra-singh-yadav',
      name: 'Captain Yogendra Singh Yadav',
      initials: 'YY',
      role: 'Param Vir Chakra Awardee & Retd. Indian Army Officer',
      shortBio:
        'Youngest recipient of India’s highest wartime gallantry award, honored at age 19 for extraordinary courage during the Kargil War.',
      fullBio:
        'Captain Yogendra Singh Yadav (Retd.) received the Param Vir Chakra at just 19 for his extraordinary bravery and resolve during the Battle of Tiger Hill in the 1999 Kargil War. Today, he speaks to youth across India about unwavering commitment, leadership under pressure, and serving a purpose larger than oneself.',
      youtubeId: null,
      accent: 'crimson',
      category: 'Armed Forces',
      featured: true,
      sessionTag: 'Opening Ceremony & Address',
    },
    {
      id: 'komal-somani',
      name: 'Komal Somani',
      initials: 'KS',
      role: 'Entrepreneur & Business Leader, Nashik',
      shortBio:
        'Champions people development, mentorship, and professional networks that expand leadership opportunities for women.',
      fullBio:
        'A prominent woman entrepreneur and business leader from Nashik, Komal Somani dedicates her work to building supportive professional ecosystems. Through mentorship and people-first leadership, she helps emerging talent—especially women—step into decision-making roles with clarity and confidence.',
      youtubeId: 'UXiA__5qXGY',
      accent: 'amber',
      category: 'Entrepreneurship',
      sessionTag: 'TEDx Talk',
    },
    {
      id: 'ankita-mehra',
      name: 'Ankita Mehra',
      initials: 'AM',
      role: 'Diversity & Inclusion Leader · K. K. Wagh Alumna',
      shortBio:
        'Advocates authentic leadership, self-confidence, and workplaces where everyone belongs and can thrive.',
      fullBio:
        'Returning to her alma mater as a K. K. Wagh alumna, Ankita Mehra leads diversity, equity, and inclusion initiatives that transform workplace culture. Her voice centers on owning one’s identity, nurturing self-belief, and designing environments where diverse perspectives shape better outcomes.',
      youtubeId: 'bb4fKe5V-yk',
      accent: 'rose',
      category: 'Entrepreneurship',
      sessionTag: 'TEDx Talk',
    },
    {
      id: 'avinash-dharmadhikari',
      name: 'Avinash Dharmadhikari',
      initials: 'AD',
      role: 'Former IAS Officer, Author & Social Activist',
      shortBio:
        'Grassroots changemaker and writer who amplifies unheard voices and turns civic conviction into sustained action.',
      fullBio:
        'A former Indian Administrative Service officer, prolific author, and social activist, Avinash Dharmadhikari has spent decades bridging governance, education, and grassroots empowerment. His reflections challenge citizens to move beyond critique and shoulder active responsibility for social change.',
      youtubeId: '2Tl-pbSivso',
      accent: 'gold',
      category: 'Civil Services',
      sessionTag: 'TEDx Talk',
    },
    {
      id: 'ashish-bharatvanshi',
      name: 'Ashish Bharatvanshi',
      initials: 'AB',
      role: 'Historian & Storyteller, Nagpur',
      shortBio:
        'Brings Indian history, Maratha heritage, and philosophy alive through vivid, research-grounded storytelling.',
      fullBio:
        'Based in Nagpur, historian and storyteller Ashish Bharatvanshi explores the intersections of Indian history, Maratha heritage, and timeless philosophical thought. By reframing historical moments with human depth, he invites modern audiences to draw courage and perspective from cultural memory.',
      youtubeId: null,
      accent: 'crimson',
      category: 'History',
      sessionTag: 'Keynote Talk',
    },
    {
      id: 'smriti-kuchhal',
      name: 'Smriti Kuchhal',
      initials: 'SK',
      role: 'National-Level Weightlifting Athlete & Mindset Coach',
      shortBio:
        'Guides young people in forging discipline, self-trust, and mental resilience both on and off the platform.',
      fullBio:
        'Competing at the national level in weightlifting while coaching youth on mindset and performance, Smriti Kuchhal embodies daily resolve. She translates lessons from strength training—consistency, patience, and handling setbacks—into practical tools for everyday resilience.',
      youtubeId: 'X09NFjk6OTk',
      accent: 'amber',
      category: 'Sports',
      sessionTag: 'TEDx Talk',
    },
    {
      id: 'bharat-chandak',
      name: 'Bharat Chandak',
      initials: 'BC',
      role: 'Independent Singer-Songwriter & Guitarist',
      shortBio:
        'Represents a new wave of Indian independent musicians turning creative passion into purposeful craft.',
      fullBio:
        'An independent singer-songwriter and guitarist, Bharat Chandak blends melodic storytelling with the realities of pursuing art on one’s own terms. His journey reflects the quiet determination required to keep creating authentically and turning passion into meaningful work.',
      youtubeId: 'ZRX5yczvEZE',
      accent: 'rose',
      category: 'Arts',
      sessionTag: 'TEDx Talk & Performance',
    },
  ],

  // Indicative day schedule (update exact slot timings in code if needed)
  timeline: [
    {
      id: 'registration',
      time: '08:30 – 09:00',
      phase: 'Arrival',
      title: 'Check-In & Stage Doors Open',
      description:
        'Attendee badge collection, welcome kit pickup, interactive foyer wall, and morning seating inside the auditorium.',
    },
    {
      id: 'inaugural',
      time: '09:00 – 09:45',
      phase: 'Opening',
      title: 'Inaugural Ceremony & Lamp Lighting',
      description:
        'Opening address with Param Vir Chakra awardee Captain Yogendra Singh Yadav setting the tone of Sankalp.',
    },
    {
      id: 'session-1',
      time: '09:45 – 11:00',
      phase: 'Session I',
      title: 'Sparks of Purpose — Talks 1 to 3',
      description:
        'First block of TEDx talks featuring perspectives on leadership, history, inclusion, and turning intent into motion.',
    },
    {
      id: 'intermission',
      time: '11:00 – 11:30',
      phase: 'Interlude',
      title: 'Networking Break & Student Showcase',
      description:
        'Refreshments, speaker corner interactions, and energetic student music and dance showcases in the hall.',
    },
    {
      id: 'music-feature',
      time: '11:30 – 12:15',
      phase: 'Live Art',
      title: 'Musical Performance — Avadhoot Gandhi & Team',
      description:
        'An evocative live musical interlude uniting tradition, rhythm, and collective energy under the stage lights.',
    },
    {
      id: 'session-2',
      time: '12:15 – 14:15',
      phase: 'Session II',
      title: 'Sustaining the Flame — Talks 4 to 7',
      description:
        'Afternoon talk block spanning civic activism, athletic mindset, mentorship, and independent music.',
    },
    {
      id: 'closing',
      time: '14:15 – 15:00',
      phase: 'Finale',
      title: 'Vote of Thanks & Closing Curtain',
      description:
        'Reflections from the organizing committee, partner recognition, group photograph, and official close of the 2026 edition.',
    },
  ],

  pastEditions: [
    {
      year: '2023',
      theme: 'Udaan',
      devanagari: 'उड़ान',
      subtitle: 'The Flight of Ideas',
      summary:
        'Inaugural journey encouraging students and thinkers across Nashik to let bold curiosity take flight.',
      motif: 'wings',
    },
    {
      year: '2024',
      theme: 'Drishti',
      devanagari: 'दृष्टि',
      subtitle: 'The Vision Beyond',
      summary:
        'A lens on clarity, foresight, and looking past immediate limits to envision equitable futures.',
      motif: 'lens',
    },
    {
      year: '2025',
      theme: 'Aarambh',
      devanagari: 'आरंभ',
      subtitle: 'The New Beginning',
      summary:
        'Celebrating fresh starts, courageous pivots, and the first deliberate step toward meaningful change.',
      motif: 'sunrise',
    },
    {
      year: '2026',
      theme: 'Sankalp',
      devanagari: 'संकल्प',
      subtitle: 'The Flame of Resolution',
      summary:
        'Moving from asking "What if?" to committing to "How?"—seven voices dedicated to relentless resolve.',
      motif: 'flame',
      current: true,
    },
  ],

  team: {
    leadership: [
      {
        name: 'Shivanjay Bajpai',
        initials: 'SB',
        role: 'Organizer & License Holder',
        department: 'Executive Lead',
      },
      {
        name: 'Malhar Deshmukh',
        initials: 'MD',
        role: 'Co-organizer',
        department: 'Executive Lead',
      },
    ],
    core: [
      {
        name: 'Sarvadnya Mali Lonkar',
        initials: 'SL',
        role: 'Partnerships / Sponsorship',
        department: 'Partnerships',
      },
      {
        name: 'Om Pawar',
        initials: 'OP',
        role: 'Operations',
        department: 'Logistics & Venue',
      },
      {
        name: 'Aniket More',
        initials: 'AMR',
        role: 'Production',
        department: 'Stage & AV',
      },
      {
        name: 'Dhawal Deshmukh',
        initials: 'DD',
        role: 'Post-production',
        department: 'Media & Editing',
      },
      {
        name: 'Tanvi Thakare',
        initials: 'TT',
        role: 'Curation',
        department: 'Speakers & Talks',
      },
      {
        name: 'Brahma Sonawane',
        initials: 'BS',
        role: 'Team Member',
        department: 'Organizing Committee',
      },
    ],
    faculty: [
      {
        name: 'Dr. Ravindra Munje',
        initials: 'RM',
        role: 'Faculty Organizer',
        department: 'Electrical Engineering Department',
      },
    ],
  },

  sponsorTiers: [
    {
      tier: 'Event Partners',
      subtitle: 'Supporting ideas worth spreading at KKWIEER',
      items: [
        { name: 'ESDC', tag: 'Partner', monogram: 'ES' },
        { name: 'Deepak Builders and Developers', tag: 'Partner', monogram: 'DB' },
        { name: 'Wason Toyota', tag: 'Partner', monogram: 'WT' },
      ],
    },
    {
      tier: 'Radio Partner',
      subtitle: 'Amplifying Sankalp across Nashik',
      items: [{ name: 'RED FM', tag: 'Official Radio Partner', monogram: 'RF', accent: true }],
    },
  ],

  connectForm: {
    interests: [
      {
        value: 'updates',
        label: 'Stay in the loop for the next edition',
        messageHint: 'Let us know what topics or ideas you would love to see next year.',
      },
      {
        value: 'nominate',
        label: 'Nominate a speaker',
        messageHint: 'Share the nominee’s name, background, and the idea worth spreading.',
      },
      {
        value: 'volunteer',
        label: 'Volunteer with the organizing team',
        messageHint: 'Tell us which team interests you (curation, production, operations, media).',
      },
      {
        value: 'partner',
        label: 'Partner or sponsor the next edition',
        messageHint: 'Briefly describe your organization and how you would like to collaborate.',
      },
      {
        value: 'general',
        label: 'General inquiry',
        messageHint: 'Write your question or note for the TEDxKKWIEER team.',
      },
    ],
  },

  faqs: [
    {
      id: 'what-is-tedx',
      question: 'What is the difference between TED and TEDx?',
      answer:
        'TED is a global nonprofit devoted to Ideas Worth Spreading. TEDx events are independently organized local gatherings operating under a free license from TED, following strict curation and production guidelines while celebrating regional voices.',
    },
    {
      id: 'who-can-attend',
      question: 'Who attended TEDxKKWIEER 2026?',
      answer:
        'The gathering brought together KKWIEER students, visitors from neighboring colleges, faculty members, alumni, and curious attendees from across Nashik and beyond.',
    },
    {
      id: 'whats-included',
      question: 'What did the full-day program include?',
      answer:
        'Attendees experienced the opening ceremony with Captain Yogendra Singh Yadav, all 7 speaker sessions, a live musical performance by Avadhoot Gandhi and team, student showcases, and networking breaks.',
    },
    {
      id: 'talks-online',
      question: 'Where can I watch the recorded 2026 talks?',
      answer:
        'Published talks are featured right here in the Talks carousel and speaker modals, and the full 2026 playlist is available on YouTube. Talks without video links yet may still be in post-production.',
    },
    {
      id: 'get-involved',
      question: 'How can I nominate a speaker, volunteer, or partner for the next edition?',
      answer:
        'Use the "Stay in the loop / Nominate a speaker" form above to share your suggestion or interest with the organizing team ahead of the upcoming edition.',
    },
  ],

  // Hidden-until-filled contact configuration:
  // Leave email empty, phones empty, or a social href empty to omit it from the UI.
  contact: {
    email: '',
    phones: [],
    socials: [
      { id: 'instagram', label: 'Instagram', href: '' },
      { id: 'linkedin', label: 'LinkedIn', href: '' },
      { id: 'youtube', label: 'YouTube Playlist', href: 'https://youtube.com/playlist?list=PLSw1ewuKUuZU', external: true },
      { id: 'ted', label: 'Official TED Event Page', href: 'https://www.ted.com/tedx/events/67197', external: true },
    ],
  },

  footer: {
    quickLinks: [
      { label: 'Home', href: '#home' },
      { label: 'About & Theme', href: '#about' },
      { label: 'Speakers', href: '#speakers' },
      { label: 'Timeline', href: '#timeline' },
      { label: 'Talks', href: '#talks' },
      { label: 'Past Editions', href: '#past-events' },
      { label: 'Committee', href: '#committee' },
      { label: 'Stay in the Loop', href: '#connect' },
    ],
    // REQUIRED TEDx license attribution — do not remove or alter wording
    licenseLine: 'This independent TEDx event is operated under license from TED.',
  },
};
