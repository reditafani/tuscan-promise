/**
 * LoVoglioWeddings — bilingual copy (EN / IT)
 * ------------------------------------------------------------------
 * Every headline, paragraph, label and placeholder description on the
 * site lives here, grouped by page. English is written first; Italian is
 * adapted (not translated word for word) and addresses couples as "voi".
 *
 * Editing notes
 * - Wrap a word or short phrase in *asterisks* to render it in
 *   italic Playfair Display (use on 1–2 key words per heading).
 * - The Italian object is typed against the English one, so if you add
 *   a key to `en` TypeScript will remind you to add it to `it` as well.
 * - `image` / `gallery` strings describe the photograph that should
 *   eventually fill each <EditorialPlaceholder /> frame.
 * - Keys such as `slug`, `category` and option `value`s are identifiers:
 *   keep them identical in both languages.
 * - Search for DRAFT_REPLACE_WITH_REAL to find sample content that must be
 *   replaced with real details before launch (see also `site.ts`).
 * - The founder's name, contact details and starting fees live in `site.ts`.
 */

export type Lang = 'en' | 'it'
export type PortfolioCategory = 'villas' | 'countryside' | 'intimate'

const en = {
  meta: {
    siteName: 'LoVoglioWeddings',
    title: 'LoVoglioWeddings — Wedding Planner in Tuscany for US Couples',
    description:
      "Hannah, an American wedding planner in Florence, personally plans 4–6 multi-day weddings a year in Chianti, the Val d’Orcia, Siena and Lucca. USD/EUR budgets, bilingual contracts, calls on your time zone.",
  },

  /* ─────────────────────────── Global ─────────────────────────── */

  nav: {
    brand: 'LoVoglioWeddings',
    homeLabel: 'LoVoglioWeddings — home',
    primaryLabel: 'Main navigation',
    links: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      inquire: 'Inquire',
    },
    cta: 'Inquire',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Choose language',
    languages: { en: 'English', it: 'Italiano' },
    menuNote: {
      label: 'The Studio',
      text: "Based in Florence. Planning in Chianti, the Val d’Orcia, Siena and Lucca.",
      hours: 'Calls on US Eastern, US Pacific and Italian time',
    },
  },

  common: {
    photoTag: 'Photo',
    skipToContent: 'Skip to content',
    close: 'Close',
  },

  /** Small interface labels used by the editorial layout. */
  ui: {
    backToTop: 'Back to top',
    liveTime: 'Live time',
    clocks: { florence: 'Florence', newYork: 'New York', note: 'I schedule calls on your morning.' },
    stickyCta: 'Check Availability',
    /** Short note beside the sticky mobile CTA (the full line lives in home.closing.eyebrow). */
    stickyNote: 'Booking 2027\u2060–\u206028',
    heroRail: { coordinates: '43.77° N · 11.25° E', place: 'Tuscany, Italy' },
    viewCelebration: 'View Celebration',
    nextCelebration: 'Next Celebration',
    previous: 'Previous',
    next: 'Next',
    photoOf: 'of',
    plannerCaption: 'Florence, Tuscany',
    onThisPage: 'On this page',
    breadcrumb: 'Breadcrumb',
    faqShort: 'FAQ',
    celebrationsIndex: 'Index of celebrations',
  },

  footer: {
    tagline: 'Wedding planning in Tuscany for couples who live an ocean away. Based in Florence, all year.',
    exploreLabel: 'Explore',
    baseLabel: 'Based in',
    base: 'Florence, Tuscany · Italy',
    regionsLabel: 'Planning across',
    regions: "Florence · Chianti · Val d’Orcia · Siena · Lucca",
    contactLabel: 'Get in touch',
    languageLabel: 'Language',
    copyright: 'LoVoglioWeddings. All rights reserved.',
    backToTop: 'Back to top',
  },

  /* ─────────────────────────── Home ─────────────────────────── */

  home: {
    hero: {
      eyebrow: 'Destination Wedding Planning · Tuscany',
      title: 'Tuscan weddings, planned by someone who *lives here*',
      subtitle:
        'An American planner based in Florence: clear budgets, calls on your time zone, and a team on the ground from welcome drinks to farewell brunch.',
      cta: 'Inquire About Your Date',
      secondaryCta: 'Discover Services',
      regions: ['Florence', 'Chianti', "Val d’Orcia", 'Siena', 'Lucca'],
      scroll: 'Scroll',
      image: "Late-afternoon light over cypress-lined hills, Val d’Orcia — ceremony wide shot",
    },

    /** Shown while `site.showPressStrip` is false. */
    highlights: {
      eyebrow: 'The Studio at a Glance',
      items: ['Based in Tuscany', 'Bilingual EN & IT', 'Multi-Day Weekend Planning', 'Expert Vendor Management'],
    },

    /** Shown only when `site.showPressStrip` is true. */
    press: {
      eyebrow: 'As Featured In',
      // DRAFT_REPLACE_WITH_REAL — list only outlets that have actually published your work.
      outlets: ['Publication One', 'Publication Two', 'Publication Three', 'Publication Four'],
    },

    manifesto: {
      eyebrow: 'Why LoVoglioWeddings',
      title: 'Italian *beauty*, American *clarity*',
      paragraphs: [
        'Planning a wedding from another continent raises fair questions. Who is actually on the ground? What does this cost in dollars? What did we just sign? I built LoVoglioWeddings to answer them before you have to ask.',
        'I’m an American planner living in Florence. I negotiate with vendors in Italian, translate every contract line by line, and send itemized budgets in USD and EUR. Calls happen on your morning, not mine.',
        'What you get is the Tuscany you came for — a family-run estate, long tables under the olive trees, a kitchen that has cooked for the same village for decades — run with the calm and follow-through you expect at home.',
      ],
      signature: 'From my studio in Florence',
      pillars: [
        { title: 'Budgets in USD & EUR', text: 'Itemized, with every payment on one calendar' },
        { title: 'One planner, start to finish', text: 'Bilingual, and on your time zone' },
        { title: 'Vendors I know personally', text: 'Chosen from weddings I’ve worked on with them' },
      ],
      image: 'Detail — hand-lettered menu on linen, olive sprig, vintage silverware',
    },

    weddings: {
      eyebrow: 'Selected Weddings',
      title: 'Weddings shaped by *place*',
      intro:
        "A villa terrace above Florence. One long table among the Val d’Orcia vines. A lemon garden outside Lucca. Every plan starts with the setting.",
      cta: 'Explore the Portfolio',
    },

    services: {
      eyebrow: 'How I Work',
      title: 'Three ways to *plan* with me',
      intro:
        'Full planning, partial planning, or a steady hand for the final weeks — chosen by how involved you want to be from home.',
      note: 'Every collection includes bilingual contracts, itemized USD/EUR budgets and an on-site team on the wedding day.',
      cta: 'Discover Services',
    },

    // DRAFT_REPLACE_WITH_REAL — sample testimonials; replace with real couples' words (with permission).
    testimonials: {
      eyebrow: 'Kind Words',
      title: 'From couples who said *sì*',
      items: [
        {
          quote:
            'We planned everything from Manhattan on a one-hour call every other Thursday. We always knew what had been paid, what was still open and what we were signing — in English. On the day itself, nobody came to us with a single question.',
          couple: 'Charlotte & Henry',
          location: 'New York, NY',
          detail: 'Married in Chianti',
        },
        {
          quote:
            'Seventy guests from Texas, three days, two hilltop towns. The shuttles ran on time, the welcome pizza night set the tone, and when the wind picked up before dinner there was already a plan to move the tables into the barn.',
          couple: 'Rachel & Liam',
          location: 'Austin, TX',
          detail: "Married in the Val d’Orcia",
        },
      ],
    },

    planner: {
      eyebrow: 'Meet the Planner',
      title: 'From the States, *at home* in Florence',
      role: 'Founder & Lead Planner',
      paragraphs: [
        'I left Boston for Florence in 2023 and stayed for the same reasons you may be drawn to marrying here: the light, the food, and the kind of long lunch that quietly turns into dinner.',
        'I take on 4\u2060–\u20606 weddings a year by choice, so every detail stays with me. I know which villas handle rain well, which drivers know the gravel roads after dark, and how to ask something of an Italian vendor without losing their trust.',
      ],
      facts: [
        { value: 'Florence', label: 'My home base, year-round' },
        { value: 'EN · IT', label: 'On every call and contract' },
        { value: 'ET · PT', label: 'Calls on your time zone' },
      ],
      cta: 'Read My Story',
      image: 'Founder portrait — natural light, Florentine courtyard',
    },

    closing: {
      eyebrow: 'Now Booking 2027 & 2028',
      title: 'Tell me about your *weekend*',
      text: 'Share your season, a rough guest count and what matters most to you. You’ll get a personal reply within 24–48 hours, with availability and honest next steps.',
      cta: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Services ─────────────────────────── */

  servicesPage: {
    meta: {
      title: 'Services',
      description:
        'Full planning, partial planning and wedding day management in Tuscany, with bilingual contracts, USD/EUR budgets and multi-day guest logistics.',
    },
    header: {
      eyebrow: 'Services',
      title: 'Planning built around your *weekend*',
      intro:
        'Most of my couples host a full weekend: welcome drinks or a pizza night, the ceremony and dinner, then a farewell brunch. I plan around how you want those days to feel — and how involved you want to be from home.',
      image: 'Wide view — candlelit reception tables in a villa courtyard at dusk',
    },
    tiersIntro: {
      eyebrow: 'Planning Collections',
      title: 'Choose how *involved* you want to be',
      text: 'Three levels of support, one standard. Each includes bilingual contracts, itemized budgets in USD and EUR, and a planner who lives here.',
    },
    labels: {
      idealFor: 'Ideal for',
      deliverables: 'What’s included',
      investment: 'Investment',
      proposal: 'Custom proposal',
      proposalNote: 'Tailored to guest count, venue, and weekend scope',
      from: 'From',
      feeNote: 'Planning fee · vendor costs billed separately',
      cta: 'Ask About This Collection',
    },
    tiers: [
      {
        number: '01',
        slug: 'full-service',
        title: 'Full-Service Planning & Design',
        summary:
          'I plan and design the whole weekend with you — venue search, budget, vendors, guest travel and every event around the wedding — and lead each day on site with my team.',
        overview:
          'The most complete collection, for couples who want one person accountable for everything. I start with the venue search and a two-currency budget, build the design and vendor team with you, and run the full weekend on site — from welcome drinks to the last shuttle after brunch.',
        ideal: 'Ideal for couples planning 12–18 months ahead',
        highlights: ['Venue search & site visits', 'Design, styling & vendor team', 'Guest travel & weekend program'],
        idealFor: [
          'Couples planning 12–18 months ahead',
          'Weekends of 50–180 guests',
          'Anyone who wants one person accountable for everything',
        ],
        deliverables: [
          'Venue shortlist, video walkthroughs & site visits',
          'Itemized USD/EUR budget & payment calendar',
          'Vendor sourcing, negotiation & bilingual contracts',
          'Design concept, styling & tastings',
          'Guest transfers, room blocks & weekend itinerary',
          'On-site team for every event of the weekend',
        ],
        image: 'Planner and couple reviewing floor plans in a villa loggia',
      },
      {
        number: '02',
        slug: 'partial-planning',
        title: 'Partial Planning & Styling',
        summary:
          'Already booked your villa? I bring in the right Tuscan vendors, shape the design, manage contracts and logistics, and run the wedding so the plan you started holds together.',
        overview:
          'For couples who have secured a venue and want an expert to take the plan from there. I complete the vendor team, set the design direction, review every contract and build the logistics — then run the wedding day itself with my team.',
        ideal: 'Ideal for couples with a venue already booked',
        highlights: ['Vendor sourcing & contracts', 'Design direction & styling', 'Timeline & logistics'],
        idealFor: [
          'Couples with a venue already booked',
          'Planning 6–12 months ahead',
          'Those who enjoy design but want local know-how',
        ],
        deliverables: [
          'Vendor recommendations & bookings',
          'Contract review & translation',
          'Design direction, palette & styling',
          'Budget tracking in USD/EUR',
          'Production timeline & transport plan',
          'On-site team on the wedding day',
        ],
        image: 'Styling detail — table linens, hand-thrown ceramics and garden roses',
      },
      {
        number: '03',
        slug: 'day-management',
        title: 'Wedding Day Management',
        summary:
          'You’ve planned it yourselves. Eight weeks out I take over: confirming every vendor in Italian, building the run of show, and leading the day so you and your families can be guests.',
        overview:
          'For couples who have planned independently and want a calm, bilingual lead for the final stretch. I step in eight weeks before the wedding, confirm every detail in Italian, rehearse the ceremony and manage the day from setup to send-off.',
        ideal: 'Ideal for intimate & self-planned weddings',
        highlights: ['Handover eight weeks out', 'Vendor confirmations in Italian', 'Rehearsal & on-site lead'],
        idealFor: [
          'Couples who have planned on their own',
          'Intimate weddings and elopements',
          'Anyone who wants a bilingual lead on the wedding day',
        ],
        deliverables: [
          'Handover meeting eight weeks out',
          'Vendor confirmations in Italian',
          'Run of show & contact sheet',
          'Ceremony rehearsal',
          'Up to 12 hours on site',
          'Contingency plan for weather & timing',
        ],
        image: 'Planner setting ceremony chairs among cypress trees before guests arrive',
      },
    ],
    support: {
      eyebrow: 'Destination Support',
      title: 'The Italian side, *handled*',
      intro: 'Included in every planning collection: the local work that is hardest to manage from another time zone.',
      items: [
        {
          title: 'Venue Scouting',
          text: 'Villas, wine estates and hill-town palazzi, shortlisted for your guest count, season and budget. You see each one on a live video walkthrough before anyone books a flight.',
          points: ['Honest notes on access, rain plans & curfews', 'Availability and pricing side by side'],
        },
        {
          title: 'Bilingual Vendor Negotiation',
          text: 'I negotiate in Italian and review every contract line by line, then walk you through it in plain English: what’s included, what’s extra, and when each payment is due.',
          points: ['Contracts translated & explained', 'Every payment on one calendar'],
        },
        {
          title: 'Multi-Day Guest Logistics',
          text: 'Shuttles between hill towns, rooms near the venue, and the welcome and farewell events that let guests enjoy the whole weekend without renting a car.',
          points: ['Transfers from Florence & Pisa airports', 'Guest itineraries & welcome notes'],
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Planning from abroad, *answered*',
      intro: 'The questions American couples ask me most often, answered plainly.',
      items: [
        {
          q: 'When should we book our planner and venue?',
          a: 'For May, June, September and October, plan on 12–18 months ahead — the most requested villas and photographers book first. Smaller weddings, or dates in April, July or November, can come together well in 8–10 months. Book your planner first: I’ll help you choose a venue that fits your guest count and budget.',
        },
        {
          q: 'How do budgets and vendor payments work?',
          a: 'You receive an itemized budget in euros with a USD estimate, updated whenever something changes. Most Italian vendors ask for a deposit at booking and the balance shortly before the wedding, usually by bank transfer. I keep every due date on one shared payment calendar and remind you well ahead.',
        },
        {
          q: 'Can we marry legally in Italy, or should the ceremony be symbolic?',
          a: 'Both work. A civil ceremony needs several documents, a sworn declaration at the US Consulate in Florence and a town-hall appointment a few days before. Many couples sign legally at home and hold a symbolic ceremony here, which leaves the setting, the time and the words entirely up to you.',
        },
        {
          q: 'How many trips to Italy will we need?',
          a: 'None are required. Most couples come once, about 6–10 months before the wedding, to see venues and do tastings over a long weekend. If travel isn’t possible, I run live video walkthroughs and, where I can, ship samples and tasting notes.',
        },
        {
          q: 'Do you arrange transport and accommodation for guests?',
          a: 'Yes. I set up room blocks near the venue, transfers from Florence and Pisa airports, and shuttles for every event. Tuscan hill roads are narrow and dark at night, so I never ask guests to drive themselves home. Everyone gets a clear itinerary with pickup times.',
        },
        {
          q: 'Can you plan the whole weekend, not just the wedding day?',
          a: 'That’s how most of my couples celebrate. A typical weekend has a welcome aperitivo or pizza night, the ceremony and dinner, and a farewell brunch, often with a wine tasting or cooking class in between. I plan each event and staff it with 2–3 trusted local assistants, so you can spend the weekend with your guests.',
        },
      ],
      moreText: 'Have a question I haven’t covered?',
      moreCta: 'Ask Me Directly',
    },
    cta: {
      eyebrow: 'Begin the Conversation',
      title: 'Find the right *level* of support',
      text: 'Tell me a little about your plans and I’ll recommend a collection, with a clear picture of what it covers before any proposal.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Portfolio ─────────────────────────── */

  portfolioPage: {
    meta: {
      title: 'Portfolio',
      description:
        "Wedding stories from villas, wine estates and hill towns across Florence, Chianti, Siena, Lucca and the Val d’Orcia.",
    },
    header: {
      eyebrow: 'Portfolio',
      title: 'Weddings, told by *place*',
      intro:
        "A selection of weddings across Florence, Chianti, Siena, Lucca and the Val d’Orcia — each shaped by its couple, its season and its landscape.",
    },
    filters: {
      label: 'Filter weddings by setting',
      all: 'All Weddings',
      villas: 'Historic Villas',
      countryside: 'Countryside Estates',
      intimate: 'Intimate Celebrations',
    },
    cardCta: 'Read Their Story',
    modal: {
      label: 'Wedding story',
      close: 'Close',
      venue: 'Venue',
      season: 'Season',
      guests: 'Guests',
      style: 'Style',
      from: 'From',
      story: 'Their Story',
      gallery: 'Gallery',
      credits: 'Vendor Credits',
      creditLabels: {
        photography: 'Photography',
        floral: 'Floral Design',
        venue: 'Venue',
        planning: 'Planning & Design',
      },
      ctaTitle: 'Planning something *similar*?',
      cta: 'Inquire About Your Date',
    },
    // DRAFT_REPLACE_WITH_REAL — sample case studies: couples, venues, stories,
    // galleries and vendor credits are editorial placeholders.
    weddings: [
      {
        slug: 'olivia-james',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Olivia & James',
        hometown: 'Boston, MA',
        venue: 'Villa Firenze',
        location: 'Florence',
        season: 'September',
        guests: '120',
        style: 'Black Tie',
        tags: ['Black Tie', 'Garden Ceremony', '120 Guests'],
        image: 'Couple on the villa terrace with the Florence skyline at dusk',
        excerpt: 'A black-tie evening above Florence, planned from Boston on monthly calls.',
        story: [
          'Olivia and James wanted the formality of a Boston ballroom and the ease of a Florentine garden. With 120 guests and two full-time jobs, they asked for one thing: never to wonder what was happening in Italy.',
          'I held a call with them on the first Tuesday of every month and kept the budget in a shared sheet, in euros and dollars. The ceremony took place under the cypresses at six; dinner moved to the terrace as the city lights came on, with shuttles back to Florence every half hour after midnight.',
        ],
        gallery: [
          'Ceremony aisle lined with olive trees and candles',
          'Couple portrait in the villa gardens',
          'Table detail — ivory linen and deep green foliage',
          'First dance on the terrace, city lights beyond',
        ],
        credits: {
          photography: 'Photographer Name · Florence',
          floral: 'Floral Studio Name · Florence',
          venue: 'Villa Firenze, Fiesole',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'sophie-daniel',
        category: 'countryside' as PortfolioCategory,
        featured: true,
        couple: 'Sophie & Daniel',
        hometown: 'Chicago, IL',
        venue: "Val d’Orcia Estate",
        location: 'Siena',
        season: 'June',
        guests: '75',
        style: 'Countryside Elegance',
        tags: ['Countryside Elegance', 'Vineyard Dinner', '75 Guests'],
        image: 'Long table among the vines, candlelight and wildflowers',
        excerpt: 'Seventy-five guests, one long table among the vines, and a hilltop sunset.',
        story: [
          "Sophie and Daniel first drove through the Val d’Orcia years before their engagement. They wanted the wedding to feel like that trip: open views, simple food done well, and nowhere else to be.",
          'The estate sits at the end of a gravel road, so I scheduled every guest transfer from Pienza and Montalcino and set the ceremony for 6:30 pm, after the June heat. Dinner was pici and local beef at a single table between the vines, with a covered barn ready in case the wind came up.',
        ],
        gallery: [
          'Hilltop ceremony with the valley stretching beyond',
          'Couple walking along a cypress-lined road',
          'Wildflower centerpieces in terracotta pots',
          'Guests raising a toast at the vineyard table at sunset',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Pienza',
          venue: "Private Estate, Val d’Orcia",
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'grace-matthew',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Grace & Matthew',
        hometown: 'Charleston, SC',
        venue: 'Historic Villa',
        location: 'Lucca',
        season: 'May',
        guests: '90',
        style: 'Romantic Classic',
        tags: ['Romantic Classic', 'Lemon Garden', '90 Guests'],
        image: 'Bride walking through the lemon house, veil caught by the breeze',
        excerpt: 'Lemon trees, garden roses and a candlelit limonaia outside Lucca.',
        story: [
          'Grace and Matthew wanted a garden wedding that felt formal without feeling stiff. A seventeenth-century villa outside Lucca, with a lemon house and clipped parterres, gave the wedding its setting.',
          'May in Lucca can bring sudden showers, so I dressed the limonaia for dinner from the start instead of holding it in reserve. The ceremony took place among potted lemon trees, cocktails followed in the parterre, and a Puccini aria — a nod to Lucca’s best-known composer — opened the evening.',
        ],
        gallery: [
          'Ceremony among potted lemon trees',
          'Bridal portrait on the villa staircase',
          'Garden roses and citrus in the centerpieces',
          'Dinner inside the candlelit limonaia',
        ],
        credits: {
          photography: 'Photographer Name · Lucca',
          floral: 'Floral Studio Name · Lucca',
          venue: 'Historic Villa, Lucca countryside',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'emma-nathan',
        category: 'countryside' as PortfolioCategory,
        featured: false,
        couple: 'Emma & Nathan',
        hometown: 'San Francisco, CA',
        venue: 'Chianti Wine Estate',
        location: 'Greve in Chianti',
        season: 'October',
        guests: '110',
        style: 'Harvest Weekend',
        tags: ['Harvest Weekend', 'Wine Estate', '110 Guests'],
        image: 'Couple among the vines at harvest, crates of grapes nearby',
        excerpt: 'A three-day harvest weekend at a family-run winery in Chianti.',
        story: [
          'Emma and Nathan both work in wine in California and wanted to marry during the vendemmia. I found them an estate where the same family has made wine for four generations.',
          'The weekend opened with a pizza night in the cellar courtyard, and the next morning guests picked grapes before the ceremony. October evenings turn cool in the hills, so I planned heaters, wraps and a fire pit for after dinner, and ran shuttles back to Greve and Panzano until late.',
        ],
        gallery: [
          'Courtyard ceremony framed by stone arches',
          'Couple portrait in the barrel cellar',
          'Harvest table with grapes, figs and candles',
          'Late evening around the fire pit',
        ],
        credits: {
          photography: 'Photographer Name · Florence',
          floral: 'Floral Studio Name · Chianti',
          venue: 'Family Wine Estate, Greve in Chianti',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'ava-lucas',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Ava & Lucas',
        hometown: 'Seattle, WA',
        venue: 'Hilltop Chapel',
        location: "Pienza, Val d’Orcia",
        season: 'April',
        guests: '12',
        style: 'Elopement',
        tags: ['Elopement', 'Chapel Ceremony', '12 Guests'],
        image: 'Couple outside a small stone chapel on a hill at sunrise',
        excerpt: 'A sunrise ceremony for twelve at a stone chapel above the valley.',
        story: [
          'Ava and Lucas wanted only their parents and four close friends. I found a small Romanesque chapel near Pienza and set the ceremony for sunrise, when mist fills the valley below.',
          'Small weddings still need permissions, so I handled the parish request and the photographer’s access to the private road weeks in advance. Afterwards the group walked down to a farmhouse for a long breakfast that became lunch under a wisteria pergola.',
        ],
        gallery: [
          'Mist rising over the valley at sunrise',
          'Vows inside the stone chapel',
          'Wisteria pergola set for a long breakfast',
          'Couple walking through spring wheat fields',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Montepulciano',
          venue: "Private Chapel, Val d’Orcia",
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'claire-benjamin',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Claire & Benjamin',
        hometown: 'Washington, DC',
        venue: 'Private Palazzo',
        location: 'Siena',
        season: 'July',
        guests: '30',
        style: 'Candlelit Dinner',
        tags: ['Candlelit Dinner', 'City Palazzo', '30 Guests'],
        image: 'Candlelit dinner table in a frescoed palazzo room',
        excerpt: 'Thirty guests, a frescoed palazzo and a candlelit dinner in Siena.',
        story: [
          'Claire and Benjamin wanted a city wedding that felt like a private dinner party. A family palazzo a few streets from the Piazza del Campo opened its frescoed rooms to them for one evening.',
          'Siena’s historic center is closed to most traffic, so I arranged permits for the florist and caterer and a short, lantern-lit walk for guests from their hotel. After a ceremony in the courtyard garden, dinner was served beneath painted ceilings, each course introduced by the chef.',
        ],
        gallery: [
          'Ceremony in a hidden courtyard garden',
          'Couple portrait in a medieval Siena street',
          'Taper candles beneath the frescoed ceiling',
          'Late-night walk across the Piazza del Campo',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Siena',
          venue: 'Private Palazzo, Siena',
          planning: 'LoVoglioWeddings',
        },
      },
    ],
    cta: {
      eyebrow: 'Your Story Next',
      title: 'Picture your *own* weekend here',
      text: 'Every wedding on this page started with a short message. Tell me your season, your setting and the feeling you want, and I’ll take it from there.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── About ─────────────────────────── */

  aboutPage: {
    meta: {
      title: 'About',
      description:
        'Meet Hannah, the American planner behind LoVoglioWeddings, based in Florence, and the four-step method that keeps planning from abroad clear and calm.',
    },
    hero: {
      eyebrow: 'About the Studio',
      title: 'American roots, a *Tuscan* home',
      role: 'Founder & Lead Planner',
      paragraphs: [
        'I left Boston for Florence in 2023 and never found a good reason to move back. Tuscany is where I live, work, and buy groceries — not somewhere I fly into for a wedding weekend.',
        'Before founding LoVoglioWeddings in 2024, I spent two to three years in hospitality and events between Boston and New York, where I learned what couples actually expect: fast answers, clear numbers, and a plan you can check anytime. Italy taught me the rest — patience, relationships, and when a handshake matters more than an email.',
        'LoVoglioWeddings brings those two worlds together. I live in Florence year-round, answer on your time zone, negotiate with vendors in their language, and stay on site — backed by two or three trusted weekend assistants — from the welcome toast to the last shuttle.',
      ],
      image: 'Founder portrait — seated on villa steps, soft afternoon light',
      facts: [
        { value: 'Florence', label: 'My home base, year-round' },
        { value: 'EN · IT', label: 'On every call and contract' },
        { value: '4\u2060–\u20606', label: 'Weddings a year' },
      ],
    },
    method: {
      eyebrow: 'The LoVoglioWeddings Method',
      title: 'Four steps, one *clear* plan',
      intro: 'A simple structure that always tells you what happens next, from the first call to the farewell brunch.',
      steps: [
        {
          number: '01',
          title: 'Vision & Budget Alignment',
          timing: '12–18 months before',
          text: 'A long first call about your guests, priorities and budget, followed by an itemized estimate in USD and EUR and a realistic timeline. Nothing is booked until the numbers make sense to you.',
        },
        {
          number: '02',
          title: 'Tuscan Venue Scouting',
          timing: '10–16 months before',
          text: 'A short list of villas, estates and borghi that suit your guest count and season, with honest notes and live video walkthroughs. When you visit, I drive you to each one.',
        },
        {
          number: '03',
          title: 'Design & Vendor Curation',
          timing: '4–12 months before',
          text: 'Moodboards, tastings and design reviews, with photographers, florists and chefs I have worked beside. Every contract is negotiated in Italian and translated for you.',
        },
        {
          number: '04',
          title: 'Wedding Week Execution',
          timing: 'The week itself',
          text: 'I run every event with 2–3 trusted local assistants, from welcome drinks to farewell brunch — vendors, timing, transport, weather plan. You spend the week with your guests.',
        },
      ],
    },
    values: {
      eyebrow: 'My Values',
      title: 'What I *promise*, always',
      intro: 'Three principles behind every decision I make for you.',
      image: 'Landscape — morning light over the Chianti hills, rows of vines',
      items: [
        {
          title: 'Clear Numbers',
          text: 'Itemized budgets, translated contracts and straight answers — including “this venue isn’t right for you.”',
        },
        {
          title: 'The Real Tuscany',
          text: 'Family-run estates, local craftspeople and seasonal menus: the Tuscany people actually live in.',
        },
        {
          title: 'Calm, Direct Care',
          text: 'One planner who knows your plans, answers on your time zone and stands beside you on the day.',
        },
      ],
    },
    cta: {
      eyebrow: 'Let’s Talk',
      title: 'Tell me about your *plans*',
      text: 'Tell me about the two of you and the weekend you have in mind. I read every inquiry myself and reply within 24–48 hours.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Inquire ─────────────────────────── */

  inquirePage: {
    meta: {
      title: 'Inquire',
      description:
        'Tell me about your Tuscan wedding: season, guest count and region. A personal reply within 24–48 hours, with availability and next steps.',
    },
    intro: {
      eyebrow: 'Inquire',
      title: 'Let’s talk about your *weekend*',
      text: 'Share a few details and I’ll reply personally with availability, first ideas and an honest sense of what your wedding could look like. Sending this commits you to nothing.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      locationLabel: 'Studio',
      location: 'Florence, Tuscany · Italy',
      responseLabel: 'Response time',
      response: 'A personal reply within 24–48 hours',
      timezoneLabel: 'Time zones',
      timezone:
        'Florence is usually 6 hours ahead of New York and 9 ahead of Los Angeles, so I schedule calls for your morning on either coast.',
      florenceTime: 'Now in Florence',
      quote: 'A good plan starts with a conversation, not a contract.',
      quoteAuthor: '— Hannah',
    },
    form: {
      title: 'Tell me about your *celebration*',
      requiredNote: 'Fields marked * are required. It takes about three minutes.',
      fields: {
        coupleNames: { label: 'Your names', placeholder: 'e.g. Maya & Ethan', hint: '' },
        email: { label: 'Email', placeholder: 'you@example.com', hint: '' },
        phone: { label: 'Phone or WhatsApp', placeholder: '+1 (555) 000-0000', hint: 'Optional — include your country code.' },
        date: {
          label: 'Preferred date or season',
          placeholder: 'e.g. June 2027, or flexible in September',
          hint: 'A month or a season is enough for now.',
        },
        region: {
          label: 'Where in Tuscany?',
          placeholder: 'Choose an area',
          hint: '',
          options: [
            { value: 'florence', label: 'Florence & the Fiesole hills' },
            { value: 'chianti', label: 'Chianti' },
            { value: 'val-dorcia', label: "Val d’Orcia & Pienza" },
            { value: 'siena', label: 'Siena & surroundings' },
            { value: 'lucca', label: 'Lucca & countryside' },
            { value: 'undecided', label: 'Not sure yet — open to ideas' },
          ],
        },
        guests: {
          label: 'Estimated guest count',
          placeholder: 'Choose a range',
          hint: '',
          options: [
            { value: 'up-to-20', label: 'Up to 20' },
            { value: '20-50', label: '20–50' },
            { value: '50-80', label: '50–80' },
            { value: '80-120', label: '80–120' },
            { value: '120-180', label: '120–180' },
            { value: '180-plus', label: 'More than 180' },
          ],
        },
        service: {
          label: 'Service of interest',
          placeholder: 'Choose a service',
          hint: '',
          options: [
            { value: 'full-service', label: 'Full-Service Planning & Design' },
            { value: 'partial-planning', label: 'Partial Planning & Styling' },
            { value: 'day-management', label: 'Wedding Day Management' },
            { value: 'undecided', label: 'Not sure yet — help us decide' },
          ],
        },
        budget: {
          label: 'Estimated overall budget',
          placeholder: 'An approximate figure or range',
          hint: 'For the whole weekend: venue, food, flowers, photography and planning.',
          // Not shown while the budget is a free-text field; kept for parity and an easy switch back.
          options: [
            { value: 'under-75k', label: 'Under €75,000' },
            { value: '75-125k', label: '€75,000–€125,000' },
            { value: '125-200k', label: '€125,000–€200,000' },
            { value: '200-300k', label: '€200,000–€300,000' },
            { value: '300k-plus', label: 'Over €300,000' },
            { value: 'exploring', label: 'Still exploring' },
          ],
        },
        timezone: {
          label: 'Your time zone',
          placeholder: 'Choose a time zone',
          hint: 'So I can suggest call times that work for you.',
          options: [
            { value: 'et', label: 'US Eastern (ET)' },
            { value: 'ct', label: 'US Central (CT)' },
            { value: 'mt', label: 'US Mountain (MT)' },
            { value: 'pt', label: 'US Pacific (PT)' },
            { value: 'akht', label: 'Alaska & Hawaii' },
            { value: 'uk', label: 'UK & Ireland (GMT)' },
            { value: 'cet', label: 'Central Europe (CET)' },
            { value: 'other', label: 'Somewhere else' },
          ],
        },
        vision: {
          label: 'Tell me more',
          placeholder:
            'How you met, the feeling you want for the weekend, anything you already know you love — or anything that worries you.',
          hint: '',
        },
      },
      submit: 'Send Inquiry',
      submitting: 'Sending…',
      privacy: 'I only use your details to reply to you. No newsletters, no sharing.',
      errors: {
        required: 'Please fill in this field.',
        email: 'Please check your email address — it looks incomplete.',
        select: 'Please choose an option.',
        phone: 'Please use digits, spaces and an optional + sign.',
        summary: 'A few details are missing — they’re highlighted below.',
        failed: 'Your message didn’t send. Please try again, or email me directly.',
      },
    },
    success: {
      eyebrow: 'Inquiry Received',
      title: 'Grazie, {names}',
      text: 'Your inquiry is with me. I’ll read it myself and reply within 24–48 hours with availability and a few first thoughts.',
      note: 'If you don’t see my reply, please check your spam or promotions folder.',
      summaryTitle: 'What you shared',
      nextTitle: 'What happens next',
      steps: [
        'A personal reply within 24–48 hours',
        'A free 30-minute call at a time that suits you',
        'A custom proposal with an itemized budget',
      ],
      primary: 'Explore the Portfolio',
      secondary: 'Send Another Inquiry',
    },
  },

  /* ─────────────────────────── 404 ─────────────────────────── */

  notFound: {
    meta: {
      title: 'Page not found',
      description: 'This page could not be found. Return to the LoVoglioWeddings home page.',
    },
    eyebrow: '404',
    title: 'This page isn’t *here*',
    text: 'The page you’re looking for doesn’t exist or is no longer available. Let’s get you back on track.',
    cta: 'Return Home',
  },
}

export type Translation = typeof en

const it: Translation = {
  meta: {
    siteName: 'LoVoglioWeddings',
    title: 'LoVoglioWeddings — Wedding planner in Toscana per coppie dall’estero',
    description:
      "Hannah, wedding planner americana con base a Firenze, segue di persona 4–6 matrimoni l’anno nel Chianti, in Val d’Orcia, a Siena e a Lucca. Budget in USD ed EUR, contratti bilingui, call sul vostro fuso orario.",
  },

  /* ─────────────────────────── Global ─────────────────────────── */

  nav: {
    brand: 'LoVoglioWeddings',
    homeLabel: 'LoVoglioWeddings — home',
    primaryLabel: 'Navigazione principale',
    links: {
      home: 'Home',
      services: 'Servizi',
      portfolio: 'Portfolio',
      about: 'Chi sono',
      inquire: 'Contatti',
    },
    cta: 'Contatti',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    languageLabel: 'Scegli la lingua',
    languages: { en: 'English', it: 'Italiano' },
    menuNote: {
      label: 'Lo Studio',
      text: "Base a Firenze. Matrimoni nel Chianti, in Val d’Orcia, a Siena e a Lucca.",
      hours: 'Call su orario USA (Est e Pacifico) e italiano',
    },
  },

  common: {
    photoTag: 'Foto',
    skipToContent: 'Vai al contenuto',
    close: 'Chiudi',
  },

  ui: {
    backToTop: 'Torna su',
    liveTime: 'Ora locale',
    clocks: { florence: 'Firenze', newYork: 'New York', note: 'Fisso le call sulla vostra mattina.' },
    stickyCta: 'Verifica la disponibilità',
    stickyNote: 'Date 2027\u2060–\u20602028',
    heroRail: { coordinates: '43.77° N · 11.25° E', place: 'Toscana, Italia' },
    viewCelebration: 'Scopri la celebrazione',
    nextCelebration: 'Celebrazione successiva',
    previous: 'Precedente',
    next: 'Successivo',
    photoOf: 'di',
    plannerCaption: 'Firenze, Toscana',
    onThisPage: 'In questa pagina',
    breadcrumb: 'Percorso di navigazione',
    faqShort: 'FAQ',
    celebrationsIndex: 'Indice delle celebrazioni',
  },

  footer: {
    tagline: 'Wedding planning in Toscana per coppie che vivono oltreoceano. Con base a Firenze, tutto l’anno.',
    exploreLabel: 'Esplora',
    baseLabel: 'Sede',
    base: 'Firenze, Toscana · Italia',
    regionsLabel: 'Organizzo matrimoni tra',
    regions: "Firenze · Chianti · Val d’Orcia · Siena · Lucca",
    contactLabel: 'Scrivimi',
    languageLabel: 'Lingua',
    copyright: 'LoVoglioWeddings. Tutti i diritti riservati.',
    backToTop: 'Torna su',
  },

  /* ─────────────────────────── Home ─────────────────────────── */

  home: {
    hero: {
      eyebrow: 'Destination Wedding · Toscana',
      title: 'Matrimoni in Toscana, organizzati da chi *ci vive*',
      subtitle:
        'Da Firenze, con metodo americano: budget chiari, call sul vostro fuso orario e un team sul posto dall’aperitivo di benvenuto al brunch di saluto.',
      cta: 'Verifica la disponibilità',
      secondaryCta: 'Scopri i servizi',
      regions: ['Firenze', 'Chianti', "Val d’Orcia", 'Siena', 'Lucca'],
      scroll: 'Scorri',
      image: "Luce del tardo pomeriggio sulle colline di cipressi, Val d’Orcia — campo largo della cerimonia",
    },

    highlights: {
      eyebrow: 'Lo studio in breve',
      items: ['Con base in Toscana', 'Bilingue EN & IT', 'Weekend di più giorni', 'Gestione ottimale dei fornitori'],
    },

    press: {
      eyebrow: 'Ne hanno parlato',
      // DRAFT_REPLACE_WITH_REAL — elencare solo testate che hanno davvero pubblicato il vostro lavoro.
      outlets: ['Testata Uno', 'Testata Due', 'Testata Tre', 'Testata Quattro'],
    },

    manifesto: {
      eyebrow: 'Perché LoVoglioWeddings',
      title: 'Bellezza *italiana*, chiarezza *americana*',
      paragraphs: [
        'Organizzare un matrimonio da un altro continente fa nascere domande legittime. Chi c’è davvero sul posto? Quanto costa, in dollari? Che cosa abbiamo appena firmato? LoVoglioWeddings nasce per rispondere prima ancora che le facciate.',
        'Vengo dagli Stati Uniti e vivo a Firenze. Tratto con i fornitori in italiano, vi traduco ogni contratto riga per riga e preparo budget dettagliati in USD ed EUR. Le call si fissano sulla vostra mattina, non sulla mia.',
        'Il risultato è la Toscana che cercate — una tenuta di famiglia, lunghe tavolate sotto gli ulivi, una cucina che serve lo stesso paese da decenni — gestita con la calma e la puntualità a cui siete abituati.',
      ],
      signature: 'Dal mio studio di Firenze',
      pillars: [
        { title: 'Budget in USD ed EUR', text: 'Voce per voce, con ogni pagamento in calendario' },
        { title: 'Un unico riferimento', text: 'Bilingue e sul vostro fuso orario' },
        { title: 'Fornitori conosciuti di persona', text: 'Scelti tra chi ha già lavorato con me' },
      ],
      image: 'Dettaglio — menu scritto a mano su lino, rametto d’ulivo, argenteria d’epoca',
    },

    weddings: {
      eyebrow: 'Matrimoni selezionati',
      title: 'Matrimoni che nascono dal *luogo*',
      intro:
        "Una terrazza sopra Firenze. Un’unica lunga tavola tra le vigne della Val d’Orcia. Un giardino di limoni alle porte di Lucca. Ogni progetto parte dal luogo.",
      cta: 'Esplora il portfolio',
    },

    services: {
      eyebrow: 'Come lavoro',
      title: 'Tre modi di *lavorare* con me',
      intro:
        'Organizzazione completa, parziale o una guida sicura per le ultime settimane — a seconda di quanto volete essere coinvolti da casa.',
      note: 'Ogni servizio include contratti bilingui, budget dettagliati in USD/EUR e un team sul posto il giorno del matrimonio.',
      cta: 'Scopri i servizi',
    },

    // DRAFT_REPLACE_WITH_REAL — testimonianze di esempio; sostituire con parole reali (con il consenso delle coppie).
    testimonials: {
      eyebrow: 'Parole gentili',
      title: 'Dalle coppie che hanno detto *sì*',
      items: [
        {
          quote:
            'Abbiamo organizzato tutto da Manhattan con una call di un’ora ogni due giovedì. Sapevamo sempre cosa era stato pagato, cosa restava aperto e cosa stavamo firmando — in inglese. Il giorno del matrimonio nessuno è venuto a farci una sola domanda.',
          couple: 'Charlotte & Henry',
          location: 'New York, NY',
          detail: 'Sposi nel Chianti',
        },
        {
          quote:
            'Settanta ospiti dal Texas, tre giorni, due borghi in collina. Le navette erano puntuali, la serata pizza di benvenuto ha dato il tono giusto e, quando prima di cena si è alzato il vento, c’era già un piano per spostare i tavoli nel fienile.',
          couple: 'Rachel & Liam',
          location: 'Austin, TX',
          detail: "Sposi in Val d’Orcia",
        },
      ],
    },

    planner: {
      eyebrow: 'Dietro lo studio',
      title: 'Dagli Stati Uniti, *di casa* a Firenze',
      role: 'Founder & Lead Planner',
      paragraphs: [
        'Ho lasciato Boston per Firenze nel 2023 e ci vivo per le stesse ragioni per cui forse pensate di sposarvi qui: la luce, la cucina e quel pranzo lungo che diventa sera.',
        'Seguo per scelta 4\u2060–\u20606 matrimoni l’anno: ogni dettaglio passa da me. So quali ville reggono bene la pioggia, quali autisti conoscono le strade bianche anche di notte e come chiedere qualcosa a un fornitore italiano senza perderne la fiducia.',
      ],
      facts: [
        { value: 'Firenze', label: 'La mia base, tutto l’anno' },
        { value: 'EN · IT', label: 'In ogni call e contratto' },
        { value: 'ET · PT', label: 'Call sul vostro fuso orario' },
      ],
      cta: 'Leggi la mia storia',
      image: 'Ritratto founder — luce naturale, cortile fiorentino',
    },

    closing: {
      eyebrow: 'Date aperte per il 2027 e il 2028',
      title: 'Raccontatemi il vostro *weekend*',
      text: 'Indicatemi la stagione, un numero di ospiti approssimativo e ciò che conta di più per voi. Riceverete una risposta personale entro 24–48 ore, con disponibilità e prossimi passi concreti.',
      cta: 'Verifica la disponibilità',
      note: 'Prima call conoscitiva di 30 minuti, gratuita',
    },
  },

  /* ─────────────────────────── Services ─────────────────────────── */

  servicesPage: {
    meta: {
      title: 'Servizi',
      description:
        'Organizzazione completa, parziale e coordinamento del giorno in Toscana, con contratti bilingui, budget in USD/EUR e logistica degli ospiti su più giorni.',
    },
    header: {
      eyebrow: 'Servizi',
      title: 'Un progetto costruito sul vostro *weekend*',
      intro:
        'Quasi tutte le mie coppie scelgono un weekend intero: aperitivo o serata pizza di benvenuto, cerimonia e cena, poi il brunch di saluto. Organizzo tutto in base a come volete vivere quei giorni — e a quanto volete essere coinvolti da casa.',
      image: 'Campo largo — tavoli a lume di candela nel cortile di una villa, al crepuscolo',
    },
    tiersIntro: {
      eyebrow: 'I servizi',
      title: 'Scegliete quanto essere *coinvolti*',
      text: 'Tre livelli di supporto, un solo standard. Ognuno include contratti bilingui, budget dettagliati in USD ed EUR e qualcuno che vive qui.',
    },
    labels: {
      idealFor: 'Ideale per',
      deliverables: 'Cosa comprende',
      investment: 'Investimento',
      proposal: 'Proposta su misura',
      proposalNote: 'Definita in base a ospiti, location e durata del weekend',
      from: 'Da',
      feeNote: 'Onorario di organizzazione · costi dei fornitori a parte',
      cta: 'Chiedi informazioni',
    },
    tiers: [
      {
        number: '01',
        slug: 'full-service',
        title: 'Organizzazione completa e design',
        summary:
          'Progetto con voi l’intero weekend — location, budget, fornitori, viaggi degli ospiti e ogni evento attorno al matrimonio — e lo guido sul posto con il mio team, giorno per giorno.',
        overview:
          'Il servizio più completo, per chi desidera un unico riferimento per tutto. Parto dalla ricerca della location e da un budget in due valute, costruisco con voi design e squadra di fornitori e guido l’intero weekend sul posto — dal brindisi di benvenuto all’ultima navetta dopo il brunch.',
        ideal: 'Ideale per chi pianifica con 12–18 mesi di anticipo',
        highlights: ['Ricerca location & sopralluoghi', 'Design, styling & fornitori', 'Viaggi ospiti & programma del weekend'],
        idealFor: [
          'Coppie che pianificano con 12–18 mesi di anticipo',
          'Weekend da 50 a 180 ospiti',
          'Chi vuole un unico riferimento per tutto',
        ],
        deliverables: [
          'Selezione di location, video-sopralluoghi & visite',
          'Budget voce per voce in USD/EUR & calendario pagamenti',
          'Ricerca fornitori, trattative & contratti bilingui',
          'Concept di design, styling & degustazioni',
          'Transfer ospiti, camere & programma del weekend',
          'Team sul posto per ogni evento del weekend',
        ],
        image: 'Planner e coppia studiano le planimetrie nella loggia di una villa',
      },
      {
        number: '02',
        slug: 'partial-planning',
        title: 'Organizzazione parziale e styling',
        summary:
          'Avete già prenotato la villa? Scelgo i fornitori toscani giusti, definisco il design, gestisco contratti e logistica e coordino il matrimonio, perché il progetto avviato regga fino in fondo.',
        overview:
          'Per chi ha già una location e cerca una persona esperta che porti avanti il progetto. Completo la squadra di fornitori, do una direzione al design, rivedo ogni contratto e organizzo la logistica — poi coordino il giorno del matrimonio con il mio team.',
        ideal: 'Ideale per chi ha già prenotato la location',
        highlights: ['Fornitori & contratti', 'Direzione del design & styling', 'Tempistiche & logistica'],
        idealFor: [
          'Coppie con la location già prenotata',
          'Chi pianifica con 6–12 mesi di anticipo',
          'Chi ama il design ma cerca esperienza locale',
        ],
        deliverables: [
          'Proposta e prenotazione dei fornitori',
          'Revisione & traduzione dei contratti',
          'Direzione del design, palette & styling',
          'Monitoraggio del budget in USD/EUR',
          'Cronoprogramma & piano dei trasporti',
          'Team sul posto il giorno del matrimonio',
        ],
        image: 'Dettaglio di styling — tovagliato, ceramiche artigianali e rose da giardino',
      },
      {
        number: '03',
        slug: 'day-management',
        title: 'Coordinamento del giorno',
        summary:
          'Avete organizzato tutto da soli. Otto settimane prima subentro io: confermo ogni fornitore in italiano, preparo la scaletta e guido la giornata, così voi e le vostre famiglie sarete ospiti.',
        overview:
          'Per chi ha organizzato in autonomia e desidera una guida calma e bilingue per l’ultimo tratto. Intervengo otto settimane prima, confermo ogni dettaglio in italiano, provo la cerimonia e gestisco la giornata dall’allestimento ai saluti.',
        ideal: 'Ideale per matrimoni intimi e organizzati in autonomia',
        highlights: ['Passaggio di consegne a otto settimane', 'Conferme ai fornitori in italiano', 'Prove & coordinamento sul posto'],
        idealFor: [
          'Coppie che hanno organizzato da sole',
          'Matrimoni intimi ed elopement',
          'Chi vuole una guida bilingue il giorno del matrimonio',
        ],
        deliverables: [
          'Incontro di passaggio a otto settimane',
          'Conferme ai fornitori in italiano',
          'Scaletta & elenco contatti',
          'Prova della cerimonia',
          'Fino a 12 ore sul posto',
          'Piano alternativo per meteo & tempi',
        ],
        image: 'Sedie della cerimonia allestite tra i cipressi prima dell’arrivo degli ospiti',
      },
    ],
    support: {
      eyebrow: 'Supporto a distanza',
      title: 'Il lato italiano, *gestito* da me',
      intro: 'Incluso in ogni servizio: il lavoro sul posto più difficile da seguire da un altro fuso orario.',
      items: [
        {
          title: 'Ricerca della location',
          text: 'Ville, tenute vinicole e palazzi nei borghi, selezionati in base a ospiti, stagione e budget. Ve li mostro in video-sopralluogo dal vivo, prima che qualcuno prenoti un volo.',
          points: ['Note sincere su accessi, piano pioggia e orari', 'Disponibilità e prezzi messi a confronto'],
        },
        {
          title: 'Trattative bilingui con i fornitori',
          text: 'Tratto in italiano e rivedo ogni contratto riga per riga, poi ve lo spiego con parole semplici: cosa è incluso, cosa è extra e quando scade ogni pagamento.',
          points: ['Contratti tradotti & spiegati', 'Tutti i pagamenti in un unico calendario'],
        },
        {
          title: 'Logistica degli ospiti su più giorni',
          text: 'Navette tra i borghi, camere vicino alla location e gli eventi di benvenuto e di saluto che permettono agli ospiti di godersi il weekend senza noleggiare un’auto.',
          points: ['Transfer dagli aeroporti di Firenze e Pisa', 'Programmi e note di benvenuto per gli ospiti'],
        },
      ],
    },
    faq: {
      eyebrow: 'Domande frequenti',
      title: 'Organizzare da lontano: le *risposte*',
      intro: 'Le domande che le coppie americane mi fanno più spesso, con risposte chiare.',
      items: [
        {
          q: 'Con quanto anticipo prenotare planner e location?',
          a: 'Per maggio, giugno, settembre e ottobre consiglio 12–18 mesi: le ville e i fotografi più richiesti si prenotano per primi. Matrimoni più piccoli, o date ad aprile, luglio o novembre, si organizzano bene anche in 8–10 mesi. Conviene fissare prima l’organizzazione: vi aiuterò a scegliere una location adatta a ospiti e budget.',
        },
        {
          q: 'Come funzionano budget e pagamenti ai fornitori?',
          a: 'Riceverete un budget dettagliato in euro, con una stima in dollari, aggiornato a ogni cambiamento. Quasi tutti i fornitori italiani chiedono un acconto alla prenotazione e il saldo poco prima del matrimonio, di solito con bonifico. Tengo tutte le scadenze in un unico calendario condiviso e ve le ricordo per tempo.',
        },
        {
          q: 'Possiamo sposarci legalmente in Italia o è meglio un rito simbolico?',
          a: 'Sono possibili entrambi. Il rito civile richiede alcuni documenti, una dichiarazione giurata al Consolato USA di Firenze e un appuntamento in Comune qualche giorno prima. Molte coppie firmano negli Stati Uniti e celebrano qui un rito simbolico, scegliendo in piena libertà luogo, orario e parole.',
        },
        {
          q: 'Quante volte dovremo venire in Italia?',
          a: 'Nessun viaggio è obbligatorio. Di solito le coppie vengono una volta, 6–10 mesi prima, per vedere le location e fare le degustazioni in un weekend lungo. Se il viaggio non è possibile, organizzo video-sopralluoghi dal vivo e, quando si può, spedisco campioni e note di degustazione.',
        },
        {
          q: 'Organizzi anche trasporti e alloggi per gli ospiti?',
          a: 'Sì. Blocco camere vicino alla location, organizzo transfer dagli aeroporti di Firenze e Pisa e navette per ogni evento. Le strade di collina sono strette e poco illuminate, quindi non chiedo mai agli ospiti di guidare al ritorno. Ognuno riceve un programma chiaro con gli orari di partenza.',
        },
        {
          q: 'Puoi organizzare tutto il weekend, non solo il matrimonio?',
          a: 'È così che festeggia la maggior parte delle mie coppie. Un weekend tipo comprende aperitivo o serata pizza di benvenuto, cerimonia e cena, brunch di saluto, spesso con una degustazione o un corso di cucina nel mezzo. Organizzo e seguo ogni evento con 2–3 assistenti locali di fiducia, così potete passare il weekend con i vostri ospiti.',
        },
      ],
      moreText: 'Avete una domanda che non trovate qui?',
      moreCta: 'Scrivetemi direttamente',
    },
    cta: {
      eyebrow: 'Iniziamo a parlarne',
      title: 'Troviamo il *livello* di supporto giusto',
      text: 'Raccontatemi qualcosa dei vostri piani: vi consiglierò il servizio più adatto, con un quadro chiaro di ciò che comprende prima di qualsiasi proposta.',
      button: 'Verifica la disponibilità',
      note: 'Prima call conoscitiva di 30 minuti, gratuita',
    },
  },

  /* ─────────────────────────── Portfolio ─────────────────────────── */

  portfolioPage: {
    meta: {
      title: 'Portfolio',
      description:
        "Storie di matrimoni in ville, tenute vinicole e borghi tra Firenze, Chianti, Siena, Lucca e la Val d’Orcia.",
    },
    header: {
      eyebrow: 'Portfolio',
      title: 'Matrimoni raccontati dal *luogo*',
      intro:
        "Una selezione di matrimoni tra Firenze, Chianti, Siena, Lucca e la Val d’Orcia — ognuno plasmato dalla sua coppia, dalla sua stagione e dal suo paesaggio.",
    },
    filters: {
      label: 'Filtra i matrimoni per ambientazione',
      all: 'Tutti i matrimoni',
      villas: 'Ville storiche',
      countryside: 'Tenute in campagna',
      intimate: 'Celebrazioni intime',
    },
    cardCta: 'Leggi la storia',
    modal: {
      label: 'Storia del matrimonio',
      close: 'Chiudi',
      venue: 'Location',
      season: 'Stagione',
      guests: 'Ospiti',
      style: 'Stile',
      from: 'Da',
      story: 'La loro storia',
      gallery: 'Galleria',
      credits: 'Fornitori',
      creditLabels: {
        photography: 'Fotografia',
        floral: 'Floral Design',
        venue: 'Location',
        planning: 'Organizzazione e design',
      },
      ctaTitle: 'State pensando a qualcosa di *simile*?',
      cta: 'Verifica la disponibilità',
    },
    // DRAFT_REPLACE_WITH_REAL — casi di esempio: coppie, location, storie,
    // gallerie e fornitori sono segnaposto editoriali.
    weddings: [
      {
        slug: 'olivia-james',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Olivia & James',
        hometown: 'Boston, MA',
        venue: 'Villa Firenze',
        location: 'Firenze',
        season: 'Settembre',
        guests: '120',
        style: 'Black Tie',
        tags: ['Black Tie', 'Cerimonia in giardino', '120 ospiti'],
        image: 'La coppia sulla terrazza della villa con Firenze al tramonto',
        excerpt: 'Una serata black tie sopra Firenze, organizzata da Boston con una call al mese.',
        story: [
          'Olivia e James volevano la formalità di una sala da ballo di Boston e la naturalezza di un giardino fiorentino. Con 120 ospiti e due lavori a tempo pieno, mi hanno chiesto una cosa sola: non doversi mai domandare cosa stesse succedendo in Italia.',
          'Ho fissato con loro una call il primo martedì di ogni mese e ho tenuto il budget in un foglio condiviso, in euro e in dollari. La cerimonia si è svolta sotto i cipressi alle sei; la cena si è spostata sulla terrazza mentre la città si illuminava, con navette per Firenze ogni mezz’ora dopo mezzanotte.',
        ],
        gallery: [
          'Navata della cerimonia tra ulivi e candele',
          'Ritratto della coppia nei giardini della villa',
          'Dettaglio della tavola — lino avorio e foglie verde scuro',
          'Primo ballo sulla terrazza, con le luci della città',
        ],
        credits: {
          photography: 'Nome Fotografo · Firenze',
          floral: 'Nome Studio Floreale · Firenze',
          venue: 'Villa Firenze, Fiesole',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'sophie-daniel',
        category: 'countryside' as PortfolioCategory,
        featured: true,
        couple: 'Sophie & Daniel',
        hometown: 'Chicago, IL',
        venue: "Tenuta in Val d’Orcia",
        location: 'Siena',
        season: 'Giugno',
        guests: '75',
        style: 'Eleganza di campagna',
        tags: ['Eleganza di campagna', 'Cena in vigna', '75 ospiti'],
        image: 'Lunga tavola tra i filari, candele e fiori di campo',
        excerpt: 'Settantacinque ospiti, un’unica lunga tavola tra le vigne e il tramonto in collina.',
        story: [
          "Sophie e Daniel avevano attraversato la Val d’Orcia in auto anni prima del fidanzamento. Volevano un matrimonio che somigliasse a quel viaggio: orizzonti aperti, cucina semplice e fatta bene, nessun altro posto dove essere.",
          'La tenuta si trova in fondo a una strada sterrata, quindi ho programmato ogni transfer da Pienza e Montalcino e fissato la cerimonia alle 18:30, dopo il caldo di giugno. A cena pici e carne locale su un’unica tavola tra i filari, con il fienile coperto pronto in caso di vento.',
        ],
        gallery: [
          'Cerimonia in collina con la valle sullo sfondo',
          'La coppia su una strada di cipressi',
          'Centrotavola di fiori di campo in vasi di terracotta',
          'Brindisi degli ospiti alla tavola in vigna, al tramonto',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Pienza',
          venue: "Tenuta privata, Val d’Orcia",
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'grace-matthew',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Grace & Matthew',
        hometown: 'Charleston, SC',
        venue: 'Villa storica',
        location: 'Lucca',
        season: 'Maggio',
        guests: '90',
        style: 'Classico romantico',
        tags: ['Classico romantico', 'Giardino dei limoni', '90 ospiti'],
        image: 'La sposa attraversa la limonaia, il velo mosso dalla brezza',
        excerpt: 'Limoni, rose da giardino e una limonaia a lume di candela vicino a Lucca.',
        story: [
          'Grace e Matthew desideravano un matrimonio in giardino formale, ma senza rigidità. Una villa seicentesca alle porte di Lucca, con la sua limonaia e i parterre all’italiana, è stata la cornice giusta.',
          'A maggio, a Lucca, gli acquazzoni arrivano all’improvviso: per questo ho allestito la limonaia per la cena fin dall’inizio, invece di tenerla di riserva. Cerimonia tra i limoni in vaso, aperitivo nel parterre e un’aria di Puccini — omaggio al compositore più celebre di Lucca — ad aprire la serata.',
        ],
        gallery: [
          'Cerimonia tra i limoni in vaso',
          'Ritratto della sposa sulla scalinata della villa',
          'Rose da giardino e agrumi nei centrotavola',
          'Cena nella limonaia a lume di candela',
        ],
        credits: {
          photography: 'Nome Fotografo · Lucca',
          floral: 'Nome Studio Floreale · Lucca',
          venue: 'Villa storica, campagna lucchese',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'emma-nathan',
        category: 'countryside' as PortfolioCategory,
        featured: false,
        couple: 'Emma & Nathan',
        hometown: 'San Francisco, CA',
        venue: 'Tenuta vinicola nel Chianti',
        location: 'Greve in Chianti',
        season: 'Ottobre',
        guests: '110',
        style: 'Weekend di vendemmia',
        tags: ['Weekend di vendemmia', 'Tenuta vinicola', '110 ospiti'],
        image: 'La coppia tra le vigne in vendemmia, cassette d’uva accanto',
        excerpt: 'Un weekend di vendemmia di tre giorni in una cantina di famiglia nel Chianti.',
        story: [
          'Emma e Nathan lavorano entrambi nel vino, in California, e volevano sposarsi durante la vendemmia. Ho trovato per loro una tenuta dove la stessa famiglia produce vino da quattro generazioni.',
          'Il weekend si è aperto con una serata pizza nel cortile della cantina e, la mattina dopo, gli ospiti hanno raccolto l’uva prima della cerimonia. In collina le sere d’ottobre sono fresche: ho previsto funghi riscaldanti, scialli e un braciere per il dopocena, con navette per Greve e Panzano fino a tardi.',
        ],
        gallery: [
          'Cerimonia nel cortile tra archi in pietra',
          'Ritratto della coppia nella barricaia',
          'Tavola della vendemmia con uva, fichi e candele',
          'Fine serata attorno al braciere',
        ],
        credits: {
          photography: 'Nome Fotografo · Firenze',
          floral: 'Nome Studio Floreale · Chianti',
          venue: 'Tenuta di famiglia, Greve in Chianti',
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'ava-lucas',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Ava & Lucas',
        hometown: 'Seattle, WA',
        venue: 'Cappella in collina',
        location: "Pienza, Val d’Orcia",
        season: 'Aprile',
        guests: '12',
        style: 'Elopement',
        tags: ['Elopement', 'Cerimonia in cappella', '12 ospiti'],
        image: 'La coppia davanti a una piccola cappella in pietra all’alba',
        excerpt: 'Una cerimonia all’alba per dodici persone in una cappella sopra la valle.',
        story: [
          'Ava e Lucas volevano accanto solo i genitori e quattro amici stretti. Ho trovato una piccola cappella romanica vicino a Pienza e fissato la cerimonia all’alba, quando la nebbia riempie la valle.',
          'Anche un matrimonio piccolo richiede permessi: ho gestito con settimane di anticipo la richiesta alla parrocchia e l’accesso del fotografo alla strada privata. Poi il gruppo è sceso a piedi fino a un casale per una lunga colazione diventata pranzo, sotto un pergolato di glicine.',
        ],
        gallery: [
          'Nebbia che sale sulla valle all’alba',
          'Le promesse nella cappella in pietra',
          'Pergolato di glicine apparecchiato per la colazione',
          'La coppia tra i campi di grano primaverili',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Montepulciano',
          venue: "Cappella privata, Val d’Orcia",
          planning: 'LoVoglioWeddings',
        },
      },
      {
        slug: 'claire-benjamin',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Claire & Benjamin',
        hometown: 'Washington, DC',
        venue: 'Palazzo privato',
        location: 'Siena',
        season: 'Luglio',
        guests: '30',
        style: 'Cena a lume di candela',
        tags: ['Cena a lume di candela', 'Palazzo in città', '30 ospiti'],
        image: 'Tavola a lume di candela in una sala affrescata',
        excerpt: 'Trenta ospiti, un palazzo affrescato e una cena a lume di candela a Siena.',
        story: [
          'Claire e Benjamin desideravano un matrimonio in città con l’atmosfera di una cena privata. Un palazzo di famiglia a pochi passi da Piazza del Campo ha aperto per loro, per una sera, le sue sale affrescate.',
          'Il centro storico di Siena è chiuso alla maggior parte del traffico: ho ottenuto i permessi per fiorista e catering e organizzato per gli ospiti una breve passeggiata, illuminata da lanterne, dall’hotel. Dopo la cerimonia nel giardino del cortile, la cena è stata servita sotto i soffitti dipinti, con ogni portata presentata dallo chef.',
        ],
        gallery: [
          'Cerimonia in un giardino nascosto nel cortile',
          'Ritratto della coppia in una via medievale di Siena',
          'Candele sotto il soffitto affrescato',
          'Passeggiata notturna in Piazza del Campo',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Siena',
          venue: 'Palazzo privato, Siena',
          planning: 'LoVoglioWeddings',
        },
      },
    ],
    cta: {
      eyebrow: 'La prossima storia',
      title: 'Immaginate qui il *vostro* weekend',
      text: 'Ogni matrimonio di questa pagina è iniziato con un breve messaggio. Raccontatemi la stagione, il luogo e l’atmosfera che desiderate: al resto penso io.',
      button: 'Verifica la disponibilità',
      note: 'Prima call conoscitiva di 30 minuti, gratuita',
    },
  },

  /* ─────────────────────────── About ─────────────────────────── */

  aboutPage: {
    meta: {
      title: 'Chi sono',
      description:
        'Conoscete Hannah, la planner americana dietro LoVoglioWeddings, con base a Firenze, e il metodo in quattro passi che rende chiaro e sereno organizzare da lontano.',
    },
    hero: {
      eyebrow: 'Lo Studio',
      title: 'Radici americane, casa in *Toscana*',
      role: 'Founder & Lead Planner',
      paragraphs: [
        'Ho lasciato Boston per Firenze nel 2023 e non ho mai trovato un buon motivo per andarmene. La Toscana è il posto in cui vivo, lavoro e faccio la spesa — non un luogo in cui atterro per un matrimonio.',
        'Prima di fondare LoVoglioWeddings nel 2024 ho lavorato due o tre anni nell’ospitalità e negli eventi tra Boston e New York, dove ho imparato cosa si aspettano le coppie: risposte rapide, numeri chiari e un piano da poter controllare in ogni momento. L’Italia mi ha insegnato il resto — la pazienza, le relazioni e quando una stretta di mano conta più di un’email.',
        'LoVoglioWeddings mette insieme queste due cose. Vivo a Firenze tutto l’anno, rispondo sul vostro fuso orario, tratto con i fornitori nella loro lingua e seguo ogni fase — con due o tre assistenti di fiducia nel weekend — dal primo brindisi all’ultima navetta.',
      ],
      image: 'Ritratto founder — sui gradini di una villa, luce morbida del pomeriggio',
      facts: [
        { value: 'Firenze', label: 'La mia base, tutto l’anno' },
        { value: 'EN · IT', label: 'In ogni call e contratto' },
        { value: '4\u2060–\u20606', label: 'Matrimoni l’anno' },
      ],
    },
    method: {
      eyebrow: 'Il metodo LoVoglioWeddings',
      title: 'Quattro passi, un piano *chiaro*',
      intro: 'Una struttura semplice che vi dice sempre cosa succede dopo, dalla prima call al brunch di saluto.',
      steps: [
        {
          number: '01',
          title: 'Visione e budget',
          timing: '12–18 mesi prima',
          text: 'Una prima lunga call su ospiti, priorità e budget, seguita da una stima dettagliata in USD ed EUR e da tempi realistici. Non si prenota nulla finché i numeri non vi convincono.',
        },
        {
          number: '02',
          title: 'Ricerca della location',
          timing: '10–16 mesi prima',
          text: 'Una breve selezione di ville, tenute e borghi adatti a numero di ospiti e stagione, con note sincere e video-sopralluoghi dal vivo. Quando venite in Italia, vi accompagno in ognuno.',
        },
        {
          number: '03',
          title: 'Design e scelta dei fornitori',
          timing: '4–12 mesi prima',
          text: 'Moodboard, degustazioni e revisioni del design, con fotografi, fioristi e chef con cui ho già lavorato. Ogni contratto è negoziato in italiano e tradotto per voi.',
        },
        {
          number: '04',
          title: 'La settimana del matrimonio',
          timing: 'La settimana stessa',
          text: 'Guido ogni evento con 2–3 assistenti locali di fiducia, dal benvenuto al brunch di saluto — fornitori, orari, trasporti e piano meteo. Voi passate la settimana con i vostri ospiti.',
        },
      ],
    },
    values: {
      eyebrow: 'I miei valori',
      title: 'Ciò che vi *prometto*, sempre',
      intro: 'Tre principi dietro ogni decisione che prendo per voi.',
      image: 'Paesaggio — luce del mattino sulle colline del Chianti, filari di vigne',
      items: [
        {
          title: 'Numeri chiari',
          text: 'Budget voce per voce, contratti tradotti e risposte dirette — anche quando la risposta è “questa location non fa per voi”.',
        },
        {
          title: 'La Toscana vera',
          text: 'Tenute di famiglia, artigiani locali e menu di stagione: la Toscana in cui le persone vivono davvero.',
        },
        {
          title: 'Cura calma e diretta',
          text: 'Un unico riferimento che conosce i vostri piani, risponde sul vostro fuso orario e il giorno del matrimonio è al vostro fianco.',
        },
      ],
    },
    cta: {
      eyebrow: 'Parliamone',
      title: 'Raccontatemi i vostri *piani*',
      text: 'Raccontatemi di voi due e del weekend che avete in mente. Leggo personalmente ogni richiesta e rispondo entro 24–48 ore.',
      button: 'Verifica la disponibilità',
      note: 'Prima call conoscitiva di 30 minuti, gratuita',
    },
  },

  /* ─────────────────────────── Inquire ─────────────────────────── */

  inquirePage: {
    meta: {
      title: 'Contatti',
      description:
        'Raccontatemi il vostro matrimonio in Toscana: stagione, numero di ospiti e zona. Risposta personale entro 24–48 ore, con disponibilità e prossimi passi.',
    },
    intro: {
      eyebrow: 'Contatti',
      title: 'Parliamo del vostro *weekend*',
      text: 'Condividete qualche dettaglio: vi risponderò personalmente con disponibilità, prime idee e un quadro sincero di come potrebbe essere il vostro matrimonio. Inviare il modulo non vi impegna in alcun modo.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      locationLabel: 'Studio',
      location: 'Firenze, Toscana · Italia',
      responseLabel: 'Tempi di risposta',
      response: 'Risposta personale entro 24–48 ore',
      timezoneLabel: 'Fusi orari',
      timezone:
        'Firenze è di solito 6 ore avanti rispetto a New York e 9 rispetto a Los Angeles: fisso le call nella vostra mattina, su entrambe le coste.',
      florenceTime: 'Ora a Firenze',
      quote: 'Un buon progetto inizia con una conversazione, non con un contratto.',
      quoteAuthor: '— Hannah',
    },
    form: {
      title: 'Raccontatemi la vostra *celebrazione*',
      requiredNote: 'I campi con * sono obbligatori. Bastano circa tre minuti.',
      fields: {
        coupleNames: { label: 'I vostri nomi', placeholder: 'es. Maya & Ethan', hint: '' },
        email: { label: 'Email', placeholder: 'nome@esempio.com', hint: '' },
        phone: { label: 'Telefono o WhatsApp', placeholder: '+1 (555) 000-0000', hint: 'Facoltativo — con il prefisso internazionale.' },
        date: {
          label: 'Data o stagione preferita',
          placeholder: 'es. giugno 2027, oppure settembre con date flessibili',
          hint: 'Per ora basta un mese o una stagione.',
        },
        region: {
          label: 'Dove in Toscana?',
          placeholder: 'Scegliete una zona',
          hint: '',
          options: [
            { value: 'florence', label: 'Firenze e colline di Fiesole' },
            { value: 'chianti', label: 'Chianti' },
            { value: 'val-dorcia', label: "Val d’Orcia e Pienza" },
            { value: 'siena', label: 'Siena e dintorni' },
            { value: 'lucca', label: 'Lucca e campagna lucchese' },
            { value: 'undecided', label: 'Non ancora — aperti a proposte' },
          ],
        },
        guests: {
          label: 'Numero di ospiti indicativo',
          placeholder: 'Scegliete una fascia',
          hint: '',
          options: [
            { value: 'up-to-20', label: 'Fino a 20' },
            { value: '20-50', label: '20–50' },
            { value: '50-80', label: '50–80' },
            { value: '80-120', label: '80–120' },
            { value: '120-180', label: '120–180' },
            { value: '180-plus', label: 'Più di 180' },
          ],
        },
        service: {
          label: 'Servizio di interesse',
          placeholder: 'Scegliete un servizio',
          hint: '',
          options: [
            { value: 'full-service', label: 'Organizzazione completa e design' },
            { value: 'partial-planning', label: 'Organizzazione parziale e styling' },
            { value: 'day-management', label: 'Coordinamento del giorno' },
            { value: 'undecided', label: 'Non lo sappiamo — consigliateci voi' },
          ],
        },
        budget: {
          label: 'Budget complessivo indicativo',
          placeholder: 'Una cifra o una fascia indicativa',
          hint: 'Per l’intero weekend: location, catering, fiori, fotografia e organizzazione.',
          // Not shown while the budget is a free-text field; kept for parity and an easy switch back.
          options: [
            { value: 'under-75k', label: 'Meno di €75.000' },
            { value: '75-125k', label: '€75.000–€125.000' },
            { value: '125-200k', label: '€125.000–€200.000' },
            { value: '200-300k', label: '€200.000–€300.000' },
            { value: '300k-plus', label: 'Oltre €300.000' },
            { value: 'exploring', label: 'Ancora da definire' },
          ],
        },
        timezone: {
          label: 'Il vostro fuso orario',
          placeholder: 'Scegliete un fuso orario',
          hint: 'Così vi propongo orari di call comodi per voi.',
          options: [
            { value: 'et', label: 'USA – Est (ET)' },
            { value: 'ct', label: 'USA – Centrale (CT)' },
            { value: 'mt', label: 'USA – Mountain (MT)' },
            { value: 'pt', label: 'USA – Pacifico (PT)' },
            { value: 'akht', label: 'Alaska e Hawaii' },
            { value: 'uk', label: 'Regno Unito e Irlanda (GMT)' },
            { value: 'cet', label: 'Europa centrale (CET)' },
            { value: 'other', label: 'Altrove' },
          ],
        },
        vision: {
          label: 'Raccontatemi di più',
          placeholder:
            'Come vi siete conosciuti, l’atmosfera che desiderate per il weekend, ciò che sapete già di amare — o ciò che vi preoccupa.',
          hint: '',
        },
      },
      submit: 'Invia la richiesta',
      submitting: 'Invio in corso…',
      privacy: 'Uso i vostri dati solo per rispondervi. Nessuna newsletter, nessuna condivisione.',
      errors: {
        required: 'Compilate questo campo.',
        email: 'Controllate l’indirizzo email: sembra incompleto.',
        select: 'Scegliete un’opzione.',
        phone: 'Usate solo cifre, spazi e, se serve, il segno +.',
        summary: 'Mancano alcuni dettagli: li trovate evidenziati qui sotto.',
        failed: 'Il messaggio non è stato inviato. Riprovate o scrivetemi direttamente.',
      },
    },
    success: {
      eyebrow: 'Richiesta ricevuta',
      title: 'Grazie, {names}',
      text: 'La vostra richiesta è arrivata. La leggerò personalmente e vi risponderò entro 24–48 ore con disponibilità e qualche prima idea.',
      note: 'Se non vedete la mia risposta, controllate la cartella spam o promozioni.',
      summaryTitle: 'Cosa mi avete raccontato',
      nextTitle: 'I prossimi passi',
      steps: [
        'Una risposta personale entro 24–48 ore',
        'Una call gratuita di 30 minuti, quando vi è comodo',
        'Una proposta su misura con budget dettagliato',
      ],
      primary: 'Esplora il portfolio',
      secondary: 'Invia un’altra richiesta',
    },
  },

  /* ─────────────────────────── 404 ─────────────────────────── */

  notFound: {
    meta: {
      title: 'Pagina non trovata',
      description: 'Questa pagina non è stata trovata. Tornate alla home di LoVoglioWeddings.',
    },
    eyebrow: '404',
    title: 'Questa pagina non è *qui*',
    text: 'La pagina che cercate non esiste o non è più disponibile. Vi riporto sulla strada giusta.',
    cta: 'Torna alla home',
  },
}

export const translations: Record<Lang, Translation> = { en, it }
