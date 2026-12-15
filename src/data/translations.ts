/**
 * Tuscan Promise — bilingual copy (EN / IT)
 * ------------------------------------------------------------------
 * Every headline, paragraph, label and placeholder description on the
 * site lives here, grouped by page.
 *
 * Editing notes
 * - Wrap a word or short phrase in *asterisks* to render it in
 *   italic Cormorant Garamond (use on 1–2 key words per heading).
 * - The Italian object is typed against the English one, so if you add
 *   a key to `en` TypeScript will remind you to add it to `it` as well.
 * - `image` / `gallery` strings describe the photograph that should
 *   eventually fill each <EditorialPlaceholder /> frame.
 * - Keys such as `slug`, `category` and option `value`s are identifiers:
 *   keep them identical in both languages.
 * - Names, figures, prices and vendor credits are placeholders.
 */

export type Lang = 'en' | 'it'
export type PortfolioCategory = 'villas' | 'countryside' | 'intimate'

const en = {
  meta: {
    siteName: 'Tuscan Promise',
    title: 'Tuscan Promise — Destination Weddings in Tuscany',
    description:
      "Destination wedding planning across Florence, Chianti, Val d'Orcia, Siena and Lucca, led by an American planner living in Tuscany.",
  },

  /* ─────────────────────────── Global ─────────────────────────── */

  nav: {
    brand: 'TUSCAN PROMISE',
    homeLabel: 'Tuscan Promise — home',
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
      text: "Based in Florence · Planning across Chianti, Val d'Orcia, Siena & Lucca",
      hours: 'Calls on US & Italian time',
    },
  },

  common: {
    photoTag: 'Photo',
    skipToContent: 'Skip to content',
    close: 'Close',
  },

  footer: {
    tagline: 'Destination wedding planning across Tuscany, from an American planner who calls it home.',
    exploreLabel: 'Explore',
    baseLabel: 'Based in',
    base: 'Florence, Tuscany · Italy',
    regionsLabel: 'Planning across',
    regions: "Florence · Chianti · Val d'Orcia · Siena · Lucca",
    contactLabel: 'Write to us',
    languageLabel: 'Language',
    copyright: 'Tuscan Promise. All rights reserved.',
    backToTop: 'Back to top',
  },

  /* ─────────────────────────── Home ─────────────────────────── */

  home: {
    hero: {
      eyebrow: 'Destination Wedding Planning · Tuscany, Italy',
      title: '*Timeless* Tuscan weddings, effortlessly planned from afar',
      subtitle:
        "An American planner on the ground in Florence, Chianti, Val d'Orcia, Siena and Lucca — fluent in your expectations and in Italian hospitality.",
      cta: 'Inquire About Your Date',
      secondaryCta: 'Discover Services',
      regions: ['Florence', 'Chianti', "Val d'Orcia", 'Siena', 'Lucca'],
      scroll: 'Scroll',
      image: "Golden hour over cypress-lined hills, Val d'Orcia — ceremony wide shot",
    },

    press: {
      eyebrow: 'As Featured In',
      outlets: ['Vogue Weddings', 'Over The Moon', 'Style Me Pretty', "Harper's Bazaar Brides"],
    },

    manifesto: {
      eyebrow: 'Our Promise',
      title: 'Where American *clarity* meets Italian *grace*',
      paragraphs: [
        'Planning a wedding an ocean away should feel like a pleasure, not a leap of faith. Tuscan Promise was founded on a simple idea: you deserve a planner who understands how you work at home and how things truly work here.',
        'I live in Tuscany, I speak both languages, and I translate far more than words — timelines, contracts, customs and expectations. Every quote is itemized in dollars and euros, every vendor is someone I have stood beside on a wedding day, and every decision is explained before it is made.',
        'The result is a celebration that feels unmistakably Italian — long tables under olive trees, a family-run kitchen, a sunset that seems arranged just for you — delivered with the calm, responsive planning you expect.',
      ],
      signature: 'With love from Florence',
      pillars: [
        { title: 'Transparent budgets', text: 'Itemized in USD & EUR, no hidden fees' },
        { title: 'One point of contact', text: 'Bilingual, on your time zone' },
        { title: 'Vendors vetted in person', text: 'Artisans we know by name' },
      ],
      image: 'Detail — hand-calligraphed menu on linen, olive sprig, vintage silverware',
    },

    weddings: {
      eyebrow: 'Curated Tuscan Weddings',
      title: 'Real celebrations, *rooted* in place',
      intro:
        "Each wedding we plan is shaped by its landscape — a Renaissance villa above Florence, a farmhouse estate in the Val d'Orcia, a walled garden outside Lucca.",
      cta: 'Explore the Portfolio',
    },

    services: {
      eyebrow: 'The Signature Approach',
      title: 'Three ways to *begin* your Tuscan story',
      intro:
        'Whether you want every detail handled or a trusted hand on the day itself, each service is built around the same promise: clarity, care and genuine Italian craft.',
      note: 'Every collection includes bilingual contracts, itemized USD/EUR budgets and a dedicated planner on the ground.',
      cta: 'Discover Services',
    },

    testimonials: {
      eyebrow: 'Kind Words',
      title: 'From couples who said *sì*',
      items: [
        {
          quote:
            'We planned our entire wedding from Manhattan and never once felt far away. She knew every vendor by name, answered our calls on New York time, and turned a villa in the hills into the most beautiful weekend of our lives.',
          couple: 'Charlotte & Henry',
          location: 'New York, NY',
          detail: 'Married in Chianti',
        },
        {
          quote:
            'Our families still talk about the dinner under the olive trees. Every euro was accounted for, every surprise was a good one, and our guests from Texas felt like honored friends of the village.',
          couple: 'Hannah & Liam',
          location: 'Austin, TX',
          detail: "Married in the Val d'Orcia",
        },
      ],
    },

    planner: {
      eyebrow: 'Meet the Planner',
      title: "Ciao, I'm *Caroline*",
      role: 'Founder & Lead Planner',
      paragraphs: [
        "I grew up in Charleston, fell in love with Florence during a semester abroad, and never quite left. More than a decade later, Tuscany is home — and helping couples from across the United States celebrate here is my life's work.",
        'I understand the questions you will have because I once had them too. My role is to be your advocate on the ground: negotiating with care, protecting your budget, and opening the doors to family-run estates and artisans most visitors never meet.',
      ],
      facts: [
        { value: '12', label: 'Years living in Tuscany' },
        { value: '140+', label: 'Weddings planned' },
        { value: 'EN · IT', label: 'Fluent in both' },
      ],
      signature: 'Caroline',
      cta: 'Read My Story',
      image: 'Founder portrait — natural light, Florentine courtyard',
    },

    closing: {
      eyebrow: 'Now Booking 2027 & 2028',
      title: "Let's begin your *Tuscan* chapter",
      text: 'Tell us your season, your guest count and the feeling you imagine. We reply personally within two business days with availability and next steps.',
      cta: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Services ─────────────────────────── */

  servicesPage: {
    meta: { title: 'Services' },
    header: {
      eyebrow: 'Services',
      title: 'Bespoke planning, *rooted* in Tuscany',
      intro:
        'No two Tuscan weddings should look alike. Every collection begins with a conversation about who you are, how you want your guests to feel, and how you prefer to work — then we build the plan around you, not a template.',
      image: 'Wide view — candlelit reception tables in a villa courtyard at blue hour',
    },
    tiersIntro: {
      eyebrow: 'Planning Collections',
      title: 'Choose the level of *care* you need',
      text: 'Three collections, one standard. Each includes bilingual contracts, itemized budgets in USD and EUR, and a dedicated planner who lives here.',
    },
    labels: {
      idealFor: 'Ideal for',
      deliverables: 'Key deliverables',
      investment: 'Investment',
      cta: 'Inquire About This Collection',
    },
    tiers: [
      {
        number: '01',
        slug: 'full-service',
        title: 'Full-Service Planning & Design',
        summary:
          'From venue scouting to the last dance, we design and orchestrate your entire celebration — creative direction, budget management, vendor curation and guest experience.',
        overview:
          'Our most complete collection. We guide you from the first venue shortlist to the final farewell brunch, shaping every creative and logistical detail so you can enjoy the engagement — and arrive in Tuscany as guests at your own wedding.',
        ideal: 'Ideal for couples planning 12–18 months ahead',
        highlights: ['Venue search & site visits', 'Complete design & styling', 'Guest travel & welcome weekend'],
        idealFor: [
          'Couples planning 12–18 months ahead',
          'Multi-day celebrations of 60–200 guests',
          'Those who want one trusted partner for everything',
        ],
        deliverables: [
          'Curated venue shortlist & accompanied site visits',
          'Full creative direction, moodboards & styling',
          'Vendor sourcing, negotiation & bilingual contracts',
          'Itemized USD/EUR budget tracking',
          'Guest travel, accommodation & welcome weekend',
          'Full wedding-week direction with on-site team',
        ],
        investment: 'From €18,000',
        investmentNote: 'Planning & design fee · vendor costs billed separately',
        image: 'Planner and couple reviewing floor plans in a villa loggia',
      },
      {
        number: '02',
        slug: 'partial-planning',
        title: 'Partial Planning & Styling',
        summary:
          'Already found your villa? We step in to refine the vision, source the right Tuscan artisans and bring a cohesive, editorial look to every moment.',
        overview:
          'For couples who have secured a venue and want an expert hand to complete the picture. We take your vision, refine it, and connect you with the Tuscan artisans who will bring it to life — while keeping the timeline and budget calm and clear.',
        ideal: 'Ideal for couples with a venue secured',
        highlights: ['Vendor sourcing & contracts', 'Design concept & moodboards', 'Timeline & logistics'],
        idealFor: [
          'Couples with a venue already booked',
          'Planning 6–12 months ahead',
          'Those who love design but want local expertise',
        ],
        deliverables: [
          'Design concept, palette & moodboards',
          'Curated vendor recommendations & bookings',
          'Contract review & translation',
          'Production timeline & logistics plan',
          'Final walkthrough at the venue',
          'Wedding-day direction with on-site team',
        ],
        investment: 'From €9,500',
        investmentNote: 'Planning & styling fee · vendor costs billed separately',
        image: 'Styling detail — table linens, hand-thrown ceramics and garden roses',
      },
      {
        number: '03',
        slug: 'day-management',
        title: 'Wedding Day Management',
        summary:
          'For couples who have planned beautifully on their own, we take the reins in the final weeks so you can be fully present on the day.',
        overview:
          'You have done the planning; we make sure it unfolds flawlessly. We step in eight weeks before the wedding to confirm every vendor, finalize the run of show, and lead the day itself — so you and your families can simply be present.',
        ideal: 'Ideal for intimate & self-planned weddings',
        highlights: ['Final-month handover', 'Rehearsal & on-site direction', 'Vendor & family liaison'],
        idealFor: [
          'Couples who have planned independently',
          'Intimate weddings and elopements',
          'Those who want a calm, bilingual lead on the day',
        ],
        deliverables: [
          'Handover meeting eight weeks out',
          'Vendor confirmations in Italian',
          'Detailed run of show & contact sheet',
          'Ceremony rehearsal direction',
          'Up to 12 hours of on-site management',
          'Emergency kit & contingency planning',
        ],
        investment: 'From €4,500',
        investmentNote: 'Management fee · vendor costs billed separately',
        image: 'Planner adjusting ceremony chairs among cypress trees before guests arrive',
      },
    ],
    support: {
      eyebrow: 'Destination Support',
      title: 'Everything an ocean away, *handled* here',
      intro: 'Included in every planning collection: the on-the-ground expertise that makes a destination wedding feel effortless.',
      items: [
        {
          title: 'Venue Scouting',
          text: 'Private villas, wine estates and medieval borghi — shortlisted to your style, guest count and budget, with live video walkthroughs or accompanied visits.',
          points: ['Availability & pricing in one place', 'Honest notes on every option'],
        },
        {
          title: 'Bilingual Vendor Negotiation',
          text: 'We negotiate in Italian, review every contract line by line, and translate it back to you clearly — so nothing is lost and nothing is assumed.',
          points: ['Contracts translated & explained', 'Fair, local pricing protected'],
        },
        {
          title: 'Multi-Day Guest Logistics',
          text: 'Welcome aperitivo, wine tastings, transfers and farewell brunch — a guest experience that turns a wedding into a Tuscan holiday.',
          points: ['Accommodation blocks & transfers', 'Guest website content & itineraries'],
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Planning in Tuscany, *answered*',
      intro: 'A few of the questions we hear most often from couples planning from the United States.',
      items: [
        {
          q: 'How far in advance should we start planning?',
          a: 'For peak season (May–June and September–October), we recommend 12–18 months to secure the most sought-after villas and vendors. Intimate weddings and off-season dates can often come together beautifully in 6–9 months.',
        },
        {
          q: 'Is a legal ceremony in Italy complicated for US citizens?',
          a: 'It involves several documents and an appointment at the US Consulate in Florence, but it is very manageable. Many of our couples choose a symbolic ceremony in Tuscany and sign legally at home — we will walk you through both options.',
        },
        {
          q: 'Do we need to visit Tuscany before the wedding?',
          a: 'It is lovely but never required. We offer live video walkthroughs of venues and detailed tastings by courier when needed. Couples who can visit usually come once, about 6–9 months before the wedding.',
        },
        {
          q: 'How do you handle budgets between dollars and euros?',
          a: 'Every estimate is itemized in both currencies, with a clear note on exchange-rate assumptions. Vendor payments are scheduled in advance so there are no surprises, and you always know where every euro is going.',
        },
        {
          q: 'What is the best season for a Tuscan wedding?',
          a: 'Late May, June and September offer warm days and golden evenings. October brings the harvest and softer light. July and August are beautiful but hot, so we plan ceremonies for late afternoon and shaded settings.',
        },
        {
          q: 'Can you help our guests with travel and accommodation?',
          a: 'Yes. We arrange room blocks, private transfers and optional experiences such as cooking classes and wine tastings, and we prepare itineraries so your guests feel looked after from arrival to departure.',
        },
      ],
      moreText: "Don't see your question here?",
      moreCta: 'Ask us directly',
    },
    cta: {
      eyebrow: 'Begin the Conversation',
      title: 'Find the collection that *fits* your story',
      text: 'Share a few details about your celebration and we will recommend the right level of support — with an honest picture of what it involves.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Portfolio ─────────────────────────── */

  portfolioPage: {
    meta: { title: 'Portfolio' },
    header: {
      eyebrow: 'Portfolio',
      title: 'Tuscan weddings, *told* with care',
      intro:
        'A selection of celebrations we have planned across Florence, Chianti, Siena, Lucca and the Val d\'Orcia — each one shaped by its couple, its season and its landscape.',
    },
    filters: {
      label: 'Filter weddings by setting',
      all: 'All Weddings',
      villas: 'Historic Villas',
      countryside: 'Countryside Estates',
      intimate: 'Intimate Celebrations',
    },
    cardCta: 'View the Wedding',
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
      ctaTitle: 'Dreaming of something *similar*?',
      cta: 'Plan a Celebration Like This',
    },
    weddings: [
      {
        slug: 'olivia-james',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Olivia & James',
        hometown: 'Boston, MA',
        venue: 'Villa di Maiano',
        location: 'Florence',
        season: 'September',
        guests: '120',
        style: 'Black Tie',
        tags: ['Black Tie', 'Garden Ceremony', '120 Guests'],
        image: 'Couple on the villa terrace with Florence skyline at dusk',
        excerpt: 'A black-tie evening above Florence, with the Duomo glowing at dusk.',
        story: [
          'Olivia and James wanted the formality of a Boston ballroom with the romance of a Florentine garden. We set the ceremony beneath centuries-old cypresses, then moved guests to the terrace as the city lit up below.',
          'Dinner was served at long tables dressed in ivory and deep green, with a string quartet giving way to a jazz band from Florence. The weekend began with a welcome aperitivo in the Oltrarno and closed with a farewell lunch in the hills of Fiesole.',
        ],
        gallery: [
          'Ceremony aisle lined with olive trees and candles',
          'Bride and groom portrait in the villa gardens',
          'Tablescape detail — ivory linens and deep green foliage',
          'First dance on the terrace, city lights beyond',
        ],
        credits: {
          photography: 'Photographer Name · Florence',
          floral: 'Floral Studio Name · Florence',
          venue: 'Villa di Maiano, Fiesole',
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'sophie-daniel',
        category: 'countryside' as PortfolioCategory,
        featured: true,
        couple: 'Sophie & Daniel',
        hometown: 'Chicago, IL',
        venue: "Val d'Orcia Estate",
        location: 'Siena',
        season: 'June',
        guests: '75',
        style: 'Rustic Elegance',
        tags: ['Rustic Elegance', 'Vineyard Dinner', '75 Guests'],
        image: 'Long harvest table among the vines, candlelight and wildflowers',
        excerpt: 'Rolling hills, wildflowers and a candlelit dinner among the vines.',
        story: [
          "Sophie and Daniel fell for the Val d'Orcia on a road trip years before their engagement. They wanted their wedding to feel like that trip: open skies, simple food done perfectly, and nowhere else to be.",
          'We hosted the ceremony on a hilltop overlooking the valley, followed by a dinner of local pici and Chianina beef at a single long table between the vines. Guests stayed in nearby agriturismi and spent the next day exploring Pienza and Montalcino.',
        ],
        gallery: [
          'Hilltop ceremony with the valley stretching beyond',
          'Couple walking along a cypress-lined road',
          'Wildflower centerpieces in terracotta vessels',
          'Guests toasting at the vineyard table at sunset',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Pienza',
          venue: "Private Estate, Val d'Orcia",
          planning: 'Tuscan Promise',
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
        image: 'Bride walking through the limonaia, veil caught by the breeze',
        excerpt: 'Lemon groves, garden roses and a candlelit limonaia outside Lucca.',
        story: [
          'Grace and Matthew dreamed of a garden wedding that felt both grand and personal. A seventeenth-century villa outside Lucca, with its lemon house and formal parterres, gave us the perfect canvas.',
          'The ceremony took place among potted lemon trees, followed by cocktails in the parterre and dinner inside the candlelit limonaia. A Puccini aria — a nod to Lucca\'s most famous son — opened the evening.',
        ],
        gallery: [
          'Ceremony among potted lemon trees',
          'Bridal portrait on the villa staircase',
          'Garden roses and citrus in the centerpieces',
          'Reception inside the candlelit limonaia',
        ],
        credits: {
          photography: 'Photographer Name · Lucca',
          floral: 'Floral Studio Name · Lucca',
          venue: 'Historic Villa, Lucca countryside',
          planning: 'Tuscan Promise',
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
        style: 'Harvest Celebration',
        tags: ['Harvest Celebration', 'Wine Estate', '110 Guests'],
        image: 'Couple among the vines during harvest, baskets of grapes nearby',
        excerpt: 'A harvest-season celebration at a family-run Chianti winery.',
        story: [
          "Two wine lovers from Napa, Emma and Nathan wanted to marry during the vendemmia. We partnered with a family-run estate whose cellars date back four generations.",
          'Guests joined a morning harvest before the ceremony in the courtyard, and dinner paired each course with a wine from the estate. The night ended around a fire pit with vin santo and cantucci.',
        ],
        gallery: [
          'Courtyard ceremony framed by stone arches',
          'Couple portrait in the barrel cellar',
          'Harvest-inspired tablescape with grapes and figs',
          'Evening gathering around the fire pit',
        ],
        credits: {
          photography: 'Photographer Name · Florence',
          floral: 'Floral Studio Name · Chianti',
          venue: 'Family Wine Estate, Greve in Chianti',
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'ava-lucas',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Ava & Lucas',
        hometown: 'Seattle, WA',
        venue: 'Hilltop Chapel',
        location: "Pienza, Val d'Orcia",
        season: 'April',
        guests: '12',
        style: 'Elopement',
        tags: ['Elopement', 'Chapel Ceremony', '12 Guests'],
        image: 'Couple outside a small stone chapel on a hill at sunrise',
        excerpt: 'A sunrise ceremony for twelve at a stone chapel above the valley.',
        story: [
          'Ava and Lucas wanted only their parents and closest friends beside them. We found a tiny Romanesque chapel on a hilltop near Pienza and planned the ceremony for sunrise, when the valley fills with mist.',
          'Afterwards, the group walked down to a farmhouse for a long, slow breakfast that became lunch — homemade pastries, pecorino and prosecco under a pergola of wisteria.',
        ],
        gallery: [
          'Mist rising over the valley at sunrise',
          'Vows inside the stone chapel',
          'Wisteria-covered pergola set for brunch',
          'Couple walking through spring wheat fields',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Montepulciano',
          venue: "Private Chapel, Val d'Orcia",
          planning: 'Tuscan Promise',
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
        image: 'Candlelit dinner table in a frescoed palazzo salon',
        excerpt: 'A frescoed palazzo, thirty guests and one unforgettable dinner in Siena.',
        story: [
          'Claire and Benjamin wanted an intimate city wedding with the feeling of a private dinner party. A family palazzo steps from Piazza del Campo opened its frescoed salons to us for the evening.',
          'After a ceremony in the courtyard garden, guests sat down to a candlelit dinner beneath painted ceilings, with each course introduced by the chef. The evening ended with a stroll through the quiet medieval streets.',
        ],
        gallery: [
          'Courtyard ceremony in a hidden city garden',
          'Couple portrait in a medieval Siena street',
          'Taper candles and fresco detail above the table',
          'Late-night walk through Piazza del Campo',
        ],
        credits: {
          photography: 'Photographer Name · Siena',
          floral: 'Floral Studio Name · Siena',
          venue: 'Private Palazzo, Siena',
          planning: 'Tuscan Promise',
        },
      },
    ],
    cta: {
      eyebrow: 'Your Story Next',
      title: 'Imagine your *own* Tuscan celebration',
      text: 'Every wedding here began with a simple message. Tell us yours — the season, the setting, the feeling — and we will take it from there.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── About ─────────────────────────── */

  aboutPage: {
    meta: { title: 'About' },
    hero: {
      eyebrow: 'About the Studio',
      title: 'An American heart, a *Tuscan* home',
      role: 'Caroline — Founder & Lead Planner',
      paragraphs: [
        'I arrived in Florence as a college student with a sketchbook and a semester-long plan. Twelve years later, I am still here — married to a Florentine, raising two bilingual children, and planning weddings in the countryside I fell in love with.',
        'Before Tuscan Promise, I spent six years in hospitality and events in New York, learning what American couples expect: responsiveness, transparency and a plan they can trust. In Italy, I learned the rest — patience, relationships, and the art of a long lunch.',
        'Tuscan Promise brings those two worlds together. I am the person who answers your emails on your time zone, negotiates with vendors in their language, and stands beside you on the day, making sure every detail feels effortless.',
      ],
      signature: 'Caroline',
      image: 'Founder portrait — seated on villa steps, soft afternoon light',
      facts: [
        { value: '12', label: 'Years in Tuscany' },
        { value: '140+', label: 'Weddings planned' },
        { value: '60+', label: 'Trusted local partners' },
      ],
    },
    method: {
      eyebrow: 'The Tuscan Promise Method',
      title: 'Four steps, one *seamless* journey',
      intro: 'A clear, proven structure that keeps you informed and in control — from the first call to the last dance.',
      steps: [
        {
          number: '01',
          title: 'Vision & Budget Alignment',
          timing: '12–18 months before',
          text: 'We start with a detailed conversation about your priorities, guest experience and investment, then translate it into an itemized USD/EUR budget and a realistic plan.',
        },
        {
          number: '02',
          title: 'Tuscan Venue Scouting',
          timing: '10–16 months before',
          text: 'A curated shortlist of villas, estates and borghi that fit your vision, with honest notes, live video tours and accompanied visits when you travel.',
        },
        {
          number: '03',
          title: 'Design & Vendor Curation',
          timing: '4–12 months before',
          text: 'Moodboards, tastings and design reviews, paired with the photographers, florists and chefs we trust — every contract negotiated and translated.',
        },
        {
          number: '04',
          title: 'Wedding Week Execution',
          timing: 'The week itself',
          text: 'Our on-site team leads every moment, from the welcome aperitivo to the farewell brunch, so you and your families can simply be present.',
        },
      ],
    },
    values: {
      eyebrow: 'Studio Values',
      title: 'What we *promise*, always',
      intro: 'Three principles guide every decision we make on your behalf.',
      image: 'Landscape — morning light over the Chianti hills, rows of vines',
      items: [
        {
          title: 'Radical Transparency',
          text: 'Itemized budgets, clear contracts and honest recommendations — even when the honest answer is "not this one."',
        },
        {
          title: 'Authentic Tuscany',
          text: 'Family-run estates, local artisans and seasonal menus that reflect the real Tuscany, not a stage set.',
        },
        {
          title: 'Calm, Personal Care',
          text: 'One dedicated planner, on your time zone, who knows your story and treats your wedding as if it were her own.',
        },
      ],
    },
    cta: {
      eyebrow: "Let's Meet",
      title: 'I would love to hear your *story*',
      text: 'Tell me about the two of you and the celebration you imagine. I personally read every inquiry and reply within two business days.',
      button: 'Inquire About Your Date',
      note: 'Complimentary 30-minute discovery call',
    },
  },

  /* ─────────────────────────── Inquire ─────────────────────────── */

  inquirePage: {
    meta: { title: 'Inquire' },
    intro: {
      eyebrow: 'Inquire',
      title: "Let's plan something *beautiful*",
      text: 'Thank you for considering Tuscan Promise. Share a few details about your celebration and I will reply personally with availability, ideas and an honest picture of what your wedding could look like.',
      emailLabel: 'Email',
      locationLabel: 'Studio',
      location: 'Florence, Tuscany · Italy',
      responseLabel: 'Response time',
      response: 'We personally respond within 24–48 hours',
      timezoneLabel: 'Time zones',
      timezone:
        'Florence is 6 hours ahead of New York and 9 ahead of Los Angeles. Calls are scheduled between 8 am and 8 pm Eastern Time.',
      florenceTime: 'Currently in Florence',
      quote: 'The best weddings begin with a conversation, not a contract.',
    },
    form: {
      title: 'Tell us about your *celebration*',
      requiredNote: 'Fields marked * are required.',
      fields: {
        coupleNames: { label: 'Couple names', placeholder: 'e.g. Olivia & James' },
        email: { label: 'Email', placeholder: 'you@example.com' },
        phone: { label: 'Phone / WhatsApp', placeholder: '+1 (555) 000-0000' },
        date: { label: 'Preferred date or season', placeholder: 'e.g. June 2027, or flexible in autumn' },
        region: {
          label: 'Desired Tuscan region',
          placeholder: 'Select a region',
          options: [
            { value: 'florence', label: 'Florence & Fiesole' },
            { value: 'chianti', label: 'Chianti' },
            { value: 'val-dorcia', label: "Val d'Orcia" },
            { value: 'siena', label: 'Siena' },
            { value: 'lucca', label: 'Lucca' },
            { value: 'undecided', label: 'Not sure yet' },
          ],
        },
        guests: {
          label: 'Estimated guest count',
          placeholder: 'Select guest count',
          options: [
            { value: 'under-30', label: 'Under 30' },
            { value: '30-60', label: '30–60' },
            { value: '60-100', label: '60–100' },
            { value: '100-150', label: '100–150' },
            { value: '150-plus', label: '150+' },
          ],
        },
        service: {
          label: 'Service of interest',
          placeholder: 'Select a service',
          options: [
            { value: 'full-service', label: 'Full-Service Planning & Design' },
            { value: 'partial-planning', label: 'Partial Planning & Styling' },
            { value: 'day-management', label: 'Wedding Day Management' },
            { value: 'undecided', label: 'Not sure yet' },
          ],
        },
        budget: {
          label: 'Estimated overall budget',
          placeholder: 'Select a range',
          options: [
            { value: 'under-50k', label: 'Under €50,000' },
            { value: '50-100k', label: '€50,000–€100,000' },
            { value: '100-150k', label: '€100,000–€150,000' },
            { value: '150-250k', label: '€150,000–€250,000' },
            { value: '250k-plus', label: '€250,000+' },
          ],
        },
        timezone: {
          label: 'Your time zone',
          placeholder: 'Select your time zone',
          options: [
            { value: 'et', label: 'US Eastern (ET)' },
            { value: 'ct', label: 'US Central (CT)' },
            { value: 'mt', label: 'US Mountain (MT)' },
            { value: 'pt', label: 'US Pacific (PT)' },
            { value: 'akht', label: 'Alaska / Hawaii' },
            { value: 'europe', label: 'Europe' },
            { value: 'other', label: 'Other' },
          ],
        },
        vision: {
          label: 'Your vision',
          placeholder: 'Tell us about the two of you, the atmosphere you imagine, and anything you already know you love.',
        },
      },
      submit: 'Send Inquiry',
      submitting: 'Sending…',
      privacy: 'Your details are used only to reply to your inquiry and are never shared.',
      errors: {
        required: 'Please complete this field.',
        email: 'Please enter a valid email address.',
        select: 'Please choose an option.',
        phone: 'Please enter a valid phone number.',
        summary: 'Please review the highlighted fields.',
        failed: 'Something went wrong while sending. Please try again, or email us directly.',
      },
    },
    success: {
      eyebrow: 'Inquiry Received',
      title: 'Grazie, {names}',
      text: 'Your inquiry is safely with us. I will read it personally and reply within 24–48 hours with availability and a few first ideas.',
      summaryTitle: 'Your details',
      nextTitle: 'What happens next',
      steps: [
        'A personal reply within 24–48 hours',
        'A complimentary 30-minute discovery call',
        'A tailored proposal and itemized budget',
      ],
      primary: 'Explore the Portfolio',
      secondary: 'Send Another Inquiry',
    },
  },

  /* ─────────────────────────── 404 ─────────────────────────── */

  notFound: {
    meta: { title: 'Page not found' },
    eyebrow: '404',
    title: 'This path leads *elsewhere*',
    text: 'The page you were looking for has moved or no longer exists. Let us guide you back.',
    cta: 'Return Home',
  },
}

export type Translation = typeof en

const it: Translation = {
  meta: {
    siteName: 'Tuscan Promise',
    title: 'Tuscan Promise — Matrimoni in Toscana',
    description:
      "Organizzazione di matrimoni a Firenze, nel Chianti, in Val d'Orcia, a Siena e a Lucca, guidata da una wedding planner americana che vive in Toscana.",
  },

  /* ─────────────────────────── Global ─────────────────────────── */

  nav: {
    brand: 'TUSCAN PROMISE',
    homeLabel: 'Tuscan Promise — home',
    primaryLabel: 'Navigazione principale',
    links: {
      home: 'Home',
      services: 'Servizi',
      portfolio: 'Portfolio',
      about: 'Chi Sono',
      inquire: 'Contatti',
    },
    cta: 'Contatti',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    languageLabel: 'Scegli la lingua',
    languages: { en: 'English', it: 'Italiano' },
    menuNote: {
      label: 'Lo Studio',
      text: "Sede a Firenze · Matrimoni nel Chianti, in Val d'Orcia, a Siena e a Lucca",
      hours: 'Chiamate su fuso orario USA e italiano',
    },
  },

  common: {
    photoTag: 'Foto',
    skipToContent: 'Vai al contenuto',
    close: 'Chiudi',
  },

  footer: {
    tagline: "Wedding planning in tutta la Toscana, da una planner americana che l'ha scelta come casa.",
    exploreLabel: 'Esplora',
    baseLabel: 'Sede',
    base: 'Firenze, Toscana · Italia',
    regionsLabel: 'Organizziamo a',
    regions: "Firenze · Chianti · Val d'Orcia · Siena · Lucca",
    contactLabel: 'Scrivici',
    languageLabel: 'Lingua',
    copyright: 'Tuscan Promise. Tutti i diritti riservati.',
    backToTop: 'Torna su',
  },

  /* ─────────────────────────── Home ─────────────────────────── */

  home: {
    hero: {
      eyebrow: 'Destination Wedding Planning · Toscana, Italia',
      title: 'Matrimoni toscani *senza tempo*, organizzati con leggerezza da lontano',
      subtitle:
        "Una wedding planner americana sul posto tra Firenze, Chianti, Val d'Orcia, Siena e Lucca — fluente nelle vostre aspettative e nell'ospitalità italiana.",
      cta: 'Verifica la Disponibilità',
      secondaryCta: 'Scopri i Servizi',
      regions: ['Firenze', 'Chianti', "Val d'Orcia", 'Siena', 'Lucca'],
      scroll: 'Scorri',
      image: "Luce dorata sulle colline di cipressi, Val d'Orcia — campo largo della cerimonia",
    },

    press: {
      eyebrow: 'Le Nostre Pubblicazioni',
      outlets: ['Vogue Weddings', 'Over The Moon', 'Style Me Pretty', "Harper's Bazaar Brides"],
    },

    manifesto: {
      eyebrow: 'La Nostra Promessa',
      title: 'Dove la *chiarezza* americana incontra la *grazia* italiana',
      paragraphs: [
        "Organizzare un matrimonio dall'altra parte dell'oceano dovrebbe essere un piacere, non un salto nel buio. Tuscan Promise nasce da un'idea semplice: meritate una planner che capisca come lavorate a casa e come funzionano davvero le cose qui.",
        'Vivo in Toscana, parlo entrambe le lingue e traduco molto più delle parole — tempistiche, contratti, usanze e aspettative. Ogni preventivo è dettagliato in dollari ed euro, ogni fornitore è qualcuno con cui ho condiviso un giorno di nozze, e ogni decisione viene spiegata prima di essere presa.',
        'Il risultato è una celebrazione inconfondibilmente italiana — lunghe tavolate sotto gli ulivi, una cucina di famiglia, un tramonto che sembra pensato solo per voi — con la cura attenta e puntuale che vi aspettate.',
      ],
      signature: 'Con affetto, da Firenze',
      pillars: [
        { title: 'Budget trasparenti', text: 'Dettagliati in USD ed EUR, senza costi nascosti' },
        { title: 'Un unico referente', text: 'Bilingue, sul vostro fuso orario' },
        { title: 'Fornitori scelti di persona', text: 'Artigiani che conosciamo per nome' },
      ],
      image: 'Dettaglio — menu calligrafato su lino, rametto d’ulivo, argenteria d’epoca',
    },

    weddings: {
      eyebrow: 'Matrimoni Toscani Selezionati',
      title: 'Celebrazioni vere, *radicate* nel territorio',
      intro:
        "Ogni matrimonio che organizziamo prende forma dal suo paesaggio — una villa rinascimentale sopra Firenze, un casale in Val d'Orcia, un giardino murato alle porte di Lucca.",
      cta: 'Esplora il Portfolio',
    },

    services: {
      eyebrow: 'Il Nostro Metodo',
      title: 'Tre modi per *iniziare* la vostra storia toscana',
      intro:
        'Che desideriate affidarci ogni dettaglio o avere una guida di fiducia nel giorno stesso, ogni servizio nasce dalla stessa promessa: chiarezza, cura e autentico artigianato italiano.',
      note: 'Ogni servizio include contratti bilingui, budget dettagliati in USD/EUR e una planner dedicata sul posto.',
      cta: 'Scopri i Servizi',
    },

    testimonials: {
      eyebrow: 'Parole Gentili',
      title: 'Dalle coppie che hanno detto *sì*',
      items: [
        {
          quote:
            "Abbiamo organizzato tutto da Manhattan senza mai sentirci lontani. Conosceva ogni fornitore per nome, rispondeva alle nostre chiamate con l'orario di New York e ha trasformato una villa in collina nel weekend più bello della nostra vita.",
          couple: 'Charlotte & Henry',
          location: 'New York, NY',
          detail: 'Sposi nel Chianti',
        },
        {
          quote:
            'Le nostre famiglie parlano ancora della cena sotto gli ulivi. Ogni euro era giustificato, ogni sorpresa era una bella sorpresa, e i nostri ospiti dal Texas si sono sentiti amici di vecchia data del paese.',
          couple: 'Hannah & Liam',
          location: 'Austin, TX',
          detail: "Sposi in Val d'Orcia",
        },
      ],
    },

    planner: {
      eyebrow: 'La Wedding Planner',
      title: 'Ciao, sono *Caroline*',
      role: 'Fondatrice & Lead Planner',
      paragraphs: [
        "Sono cresciuta a Charleston, mi sono innamorata di Firenze durante un semestre di studio all'estero e non me ne sono più andata. Oltre dieci anni dopo, la Toscana è casa mia — e aiutare coppie da tutti gli Stati Uniti a sposarsi qui è il lavoro della mia vita.",
        'Conosco le domande che avrete perché un tempo erano anche le mie. Il mio ruolo è essere la vostra alleata sul posto: negoziare con garbo, proteggere il vostro budget e aprirvi le porte di tenute di famiglia e artigiani che pochi visitatori conoscono.',
      ],
      facts: [
        { value: '12', label: 'Anni in Toscana' },
        { value: '140+', label: 'Matrimoni organizzati' },
        { value: 'EN · IT', label: 'Fluente in entrambe' },
      ],
      signature: 'Caroline',
      cta: 'Leggi la Mia Storia',
      image: 'Ritratto della fondatrice — luce naturale, cortile fiorentino',
    },

    closing: {
      eyebrow: 'Date Disponibili 2027 & 2028',
      title: 'Iniziamo il vostro capitolo *toscano*',
      text: "Raccontateci la stagione, il numero di ospiti e l'atmosfera che immaginate. Rispondiamo personalmente entro due giorni lavorativi con disponibilità e prossimi passi.",
      cta: 'Verifica la Disponibilità',
      note: 'Prima consulenza gratuita di 30 minuti',
    },
  },

  /* ─────────────────────────── Services ─────────────────────────── */

  servicesPage: {
    meta: { title: 'Servizi' },
    header: {
      eyebrow: 'Servizi',
      title: 'Organizzazione su misura, *radicata* in Toscana',
      intro:
        'Non esistono due matrimoni toscani uguali. Ogni servizio inizia con una conversazione su chi siete, su come volete far sentire i vostri ospiti e su come preferite lavorare — poi costruiamo il progetto intorno a voi, non a un modello.',
      image: 'Campo largo — tavoli della cena a lume di candela nel cortile di una villa, all’ora blu',
    },
    tiersIntro: {
      eyebrow: 'I Nostri Servizi',
      title: 'Scegliete il livello di *cura* che desiderate',
      text: 'Tre servizi, un solo standard. Ognuno include contratti bilingui, budget dettagliati in USD ed EUR e una planner dedicata che vive qui.',
    },
    labels: {
      idealFor: 'Ideale per',
      deliverables: 'Cosa include',
      investment: 'Investimento',
      cta: 'Richiedi Informazioni',
    },
    tiers: [
      {
        number: '01',
        slug: 'full-service',
        title: 'Organizzazione Completa & Design',
        summary:
          "Dalla ricerca della location all'ultimo ballo, progettiamo e dirigiamo l'intera celebrazione — direzione creativa, gestione del budget, selezione dei fornitori ed esperienza degli ospiti.",
        overview:
          "Il nostro servizio più completo. Vi accompagniamo dalla prima selezione di location fino al brunch di saluto, curando ogni dettaglio creativo e logistico così che possiate godervi il fidanzamento — e arrivare in Toscana come ospiti del vostro stesso matrimonio.",
        ideal: 'Ideale per chi pianifica con 12–18 mesi di anticipo',
        highlights: ['Ricerca location & sopralluoghi', 'Design & styling completo', 'Viaggio ospiti & weekend di benvenuto'],
        idealFor: [
          'Coppie che pianificano con 12–18 mesi di anticipo',
          'Celebrazioni di più giorni da 60–200 ospiti',
          'Chi desidera un unico partner di fiducia per tutto',
        ],
        deliverables: [
          'Selezione di location & sopralluoghi accompagnati',
          'Direzione creativa completa, moodboard & styling',
          'Ricerca fornitori, trattative & contratti bilingui',
          'Monitoraggio del budget dettagliato in USD/EUR',
          'Viaggio, alloggi ospiti & weekend di benvenuto',
          'Regia della settimana del matrimonio con team sul posto',
        ],
        investment: 'Da €18.000',
        investmentNote: 'Onorario di organizzazione & design · costi dei fornitori esclusi',
        image: 'La planner e la coppia studiano le planimetrie nella loggia di una villa',
      },
      {
        number: '02',
        slug: 'partial-planning',
        title: 'Organizzazione Parziale & Styling',
        summary:
          'Avete già trovato la vostra villa? Interveniamo per affinare la visione, scegliere gli artigiani toscani giusti e dare a ogni momento uno stile coerente ed editoriale.',
        overview:
          'Per le coppie che hanno già una location e desiderano una guida esperta per completare il quadro. Affiniamo la vostra visione e vi mettiamo in contatto con gli artigiani toscani che la renderanno reale — mantenendo tempi e budget sereni e chiari.',
        ideal: 'Ideale per chi ha già scelto la location',
        highlights: ['Selezione fornitori & contratti', 'Concept & moodboard', 'Tempistiche & logistica'],
        idealFor: [
          'Coppie che hanno già prenotato la location',
          'Chi pianifica con 6–12 mesi di anticipo',
          'Chi ama il design ma cerca competenza locale',
        ],
        deliverables: [
          'Concept, palette & moodboard',
          'Selezione e prenotazione dei fornitori',
          'Revisione & traduzione dei contratti',
          'Cronoprogramma & piano logistico',
          'Sopralluogo finale in location',
          'Regia del giorno con team sul posto',
        ],
        investment: 'Da €9.500',
        investmentNote: 'Onorario di organizzazione & styling · costi dei fornitori esclusi',
        image: 'Dettaglio di styling — tovagliato, ceramiche artigianali e rose da giardino',
      },
      {
        number: '03',
        slug: 'day-management',
        title: 'Coordinamento del Giorno',
        summary:
          'Per le coppie che hanno organizzato tutto con cura, prendiamo le redini nelle ultime settimane, così potrete vivere ogni istante del vostro giorno.',
        overview:
          "Voi avete organizzato; noi ci assicuriamo che tutto si svolga alla perfezione. Interveniamo otto settimane prima del matrimonio per confermare ogni fornitore, definire la scaletta e guidare la giornata — così voi e le vostre famiglie potrete semplicemente esserci.",
        ideal: 'Ideale per matrimoni intimi & auto-organizzati',
        highlights: ["Passaggio di consegne nell'ultimo mese", 'Prove & regia sul posto', 'Contatto con fornitori & famiglie'],
        idealFor: [
          'Coppie che hanno organizzato in autonomia',
          'Matrimoni intimi ed elopement',
          'Chi desidera una guida serena e bilingue nel giorno',
        ],
        deliverables: [
          'Incontro di passaggio otto settimane prima',
          'Conferme dei fornitori in italiano',
          'Scaletta dettagliata & elenco contatti',
          'Regia delle prove della cerimonia',
          'Fino a 12 ore di coordinamento sul posto',
          'Kit di emergenza & piani alternativi',
        ],
        investment: 'Da €4.500',
        investmentNote: 'Onorario di coordinamento · costi dei fornitori esclusi',
        image: 'La planner sistema le sedie della cerimonia tra i cipressi prima dell’arrivo degli ospiti',
      },
    ],
    support: {
      eyebrow: 'Supporto a Distanza',
      title: "Tutto ciò che è oltreoceano, *gestito* qui",
      intro: 'Incluso in ogni servizio di organizzazione: la competenza sul posto che rende un destination wedding davvero sereno.',
      items: [
        {
          title: 'Ricerca della Location',
          text: 'Ville private, tenute vinicole e borghi medievali — selezionati in base al vostro stile, al numero di ospiti e al budget, con visite video in diretta o sopralluoghi accompagnati.',
          points: ['Disponibilità e prezzi in un unico posto', 'Note sincere su ogni opzione'],
        },
        {
          title: 'Trattative Bilingui con i Fornitori',
          text: 'Trattiamo in italiano, rivediamo ogni contratto riga per riga e ve lo spieghiamo con chiarezza — così nulla va perso e nulla è dato per scontato.',
          points: ['Contratti tradotti & spiegati', 'Prezzi locali equi e tutelati'],
        },
        {
          title: 'Logistica Ospiti su Più Giorni',
          text: 'Aperitivo di benvenuto, degustazioni, transfer e brunch di saluto — un’esperienza che trasforma il matrimonio in una vacanza toscana.',
          points: ['Blocchi camere & transfer', 'Contenuti per il sito ospiti & itinerari'],
        },
      ],
    },
    faq: {
      eyebrow: 'Domande',
      title: 'Sposarsi in Toscana, *le risposte*',
      intro: 'Alcune delle domande che ci fanno più spesso le coppie che organizzano dagli Stati Uniti.',
      items: [
        {
          q: 'Con quanto anticipo dovremmo iniziare a organizzare?',
          a: "Per l'alta stagione (maggio–giugno e settembre–ottobre) consigliamo 12–18 mesi, per assicurarsi le ville e i fornitori più richiesti. I matrimoni intimi e le date fuori stagione possono prendere forma splendidamente anche in 6–9 mesi.",
        },
        {
          q: 'Il rito civile in Italia è complicato per i cittadini americani?',
          a: 'Richiede alcuni documenti e un appuntamento al Consolato USA di Firenze, ma è assolutamente gestibile. Molte coppie scelgono una cerimonia simbolica in Toscana e firmano legalmente a casa — vi illustreremo entrambe le opzioni.',
        },
        {
          q: 'Dobbiamo visitare la Toscana prima del matrimonio?',
          a: 'È bello, ma non è mai obbligatorio. Offriamo visite video in diretta delle location e degustazioni spedite a domicilio quando serve. Chi può viaggiare di solito viene una volta, circa 6–9 mesi prima.',
        },
        {
          q: 'Come gestite il budget tra dollari ed euro?',
          a: 'Ogni preventivo è dettagliato in entrambe le valute, con una nota chiara sul tasso di cambio ipotizzato. I pagamenti ai fornitori sono pianificati in anticipo, senza sorprese, e saprete sempre dove va ogni euro.',
        },
        {
          q: 'Qual è la stagione migliore per un matrimonio in Toscana?',
          a: 'Fine maggio, giugno e settembre offrono giornate calde e serate dorate. Ottobre porta la vendemmia e una luce più morbida. Luglio e agosto sono splendidi ma caldi: pianifichiamo cerimonie nel tardo pomeriggio e in luoghi ombreggiati.',
        },
        {
          q: 'Potete aiutare i nostri ospiti con viaggio e alloggio?',
          a: 'Certo. Organizziamo blocchi camere, transfer privati ed esperienze facoltative come corsi di cucina e degustazioni, e prepariamo itinerari perché i vostri ospiti si sentano accolti dall’arrivo alla partenza.',
        },
      ],
      moreText: 'Non trovate la vostra domanda?',
      moreCta: 'Scriveteci direttamente',
    },
    cta: {
      eyebrow: 'Iniziamo a Parlarne',
      title: 'Troviamo il servizio *giusto* per voi',
      text: 'Condividete qualche dettaglio sulla vostra celebrazione e vi consiglieremo il livello di supporto più adatto — con un quadro sincero di ciò che comporta.',
      button: 'Verifica la Disponibilità',
      note: 'Prima consulenza gratuita di 30 minuti',
    },
  },

  /* ─────────────────────────── Portfolio ─────────────────────────── */

  portfolioPage: {
    meta: { title: 'Portfolio' },
    header: {
      eyebrow: 'Portfolio',
      title: 'Matrimoni toscani, *raccontati* con cura',
      intro:
        "Una selezione delle celebrazioni che abbiamo organizzato tra Firenze, Chianti, Siena, Lucca e la Val d'Orcia — ognuna plasmata dalla sua coppia, dalla sua stagione e dal suo paesaggio.",
    },
    filters: {
      label: 'Filtra i matrimoni per ambientazione',
      all: 'Tutti i Matrimoni',
      villas: 'Ville Storiche',
      countryside: 'Tenute in Campagna',
      intimate: 'Celebrazioni Intime',
    },
    cardCta: 'Scopri il Matrimonio',
    modal: {
      label: 'Storia del matrimonio',
      close: 'Chiudi',
      venue: 'Location',
      season: 'Stagione',
      guests: 'Ospiti',
      style: 'Stile',
      from: 'Da',
      story: 'La Loro Storia',
      gallery: 'Galleria',
      credits: 'Fornitori',
      creditLabels: {
        photography: 'Fotografia',
        floral: 'Floral Design',
        venue: 'Location',
        planning: 'Organizzazione & Design',
      },
      ctaTitle: 'Sognate qualcosa di *simile*?',
      cta: 'Organizza una Celebrazione Così',
    },
    weddings: [
      {
        slug: 'olivia-james',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Olivia & James',
        hometown: 'Boston, MA',
        venue: 'Villa di Maiano',
        location: 'Firenze',
        season: 'Settembre',
        guests: '120',
        style: 'Black Tie',
        tags: ['Black Tie', 'Cerimonia in Giardino', '120 Ospiti'],
        image: 'Coppia sulla terrazza della villa con lo skyline di Firenze al tramonto',
        excerpt: 'Una serata black tie sopra Firenze, con il Duomo illuminato al tramonto.',
        story: [
          "Olivia e James desideravano l'eleganza di una sala da ballo di Boston con il romanticismo di un giardino fiorentino. Abbiamo celebrato la cerimonia sotto cipressi secolari, per poi accompagnare gli ospiti sulla terrazza mentre la città si accendeva.",
          "La cena è stata servita su lunghe tavolate in avorio e verde profondo, con un quartetto d'archi seguito da una band jazz fiorentina. Il weekend è iniziato con un aperitivo di benvenuto in Oltrarno e si è concluso con un pranzo di saluto sulle colline di Fiesole.",
        ],
        gallery: [
          'Navata della cerimonia tra ulivi e candele',
          'Ritratto degli sposi nei giardini della villa',
          'Dettaglio della tavola — lino avorio e foglie verde scuro',
          'Primo ballo sulla terrazza, con le luci della città',
        ],
        credits: {
          photography: 'Nome Fotografo · Firenze',
          floral: 'Nome Studio Floreale · Firenze',
          venue: 'Villa di Maiano, Fiesole',
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'sophie-daniel',
        category: 'countryside' as PortfolioCategory,
        featured: true,
        couple: 'Sophie & Daniel',
        hometown: 'Chicago, IL',
        venue: "Tenuta in Val d'Orcia",
        location: 'Siena',
        season: 'Giugno',
        guests: '75',
        style: 'Eleganza Rustica',
        tags: ['Eleganza Rustica', 'Cena in Vigna', '75 Ospiti'],
        image: 'Lunga tavolata tra i filari, candele e fiori di campo',
        excerpt: 'Colline, fiori di campo e una cena a lume di candela tra le vigne.',
        story: [
          "Sophie e Daniel si sono innamorati della Val d'Orcia durante un viaggio in auto, anni prima del fidanzamento. Volevano che il matrimonio somigliasse a quel viaggio: cieli aperti, cibo semplice e perfetto, e nessun altro posto dove essere.",
          'La cerimonia si è svolta su una collina affacciata sulla valle, seguita da una cena di pici e Chianina su un’unica lunga tavola tra le vigne. Gli ospiti hanno soggiornato negli agriturismi vicini e il giorno dopo hanno esplorato Pienza e Montalcino.',
        ],
        gallery: [
          'Cerimonia in collina con la valle sullo sfondo',
          'La coppia su una strada di cipressi',
          'Centrotavola di fiori di campo in vasi di terracotta',
          'Brindisi degli ospiti alla tavola in vigna al tramonto',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Pienza',
          venue: "Tenuta Privata, Val d'Orcia",
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'grace-matthew',
        category: 'villas' as PortfolioCategory,
        featured: true,
        couple: 'Grace & Matthew',
        hometown: 'Charleston, SC',
        venue: 'Villa Storica',
        location: 'Lucca',
        season: 'Maggio',
        guests: '90',
        style: 'Classico Romantico',
        tags: ['Classico Romantico', 'Giardino dei Limoni', '90 Ospiti'],
        image: 'La sposa attraversa la limonaia, il velo mosso dalla brezza',
        excerpt: 'Limoni, rose da giardino e una limonaia a lume di candela vicino a Lucca.',
        story: [
          'Grace e Matthew sognavano un matrimonio in giardino grandioso ma personale. Una villa seicentesca alle porte di Lucca, con la sua limonaia e i parterre all’italiana, è stata la cornice perfetta.',
          'La cerimonia si è svolta tra i limoni in vaso, seguita dal cocktail nel parterre e dalla cena nella limonaia illuminata dalle candele. Un’aria di Puccini — omaggio al più celebre figlio di Lucca — ha aperto la serata.',
        ],
        gallery: [
          'Cerimonia tra i limoni in vaso',
          'Ritratto della sposa sulla scalinata della villa',
          'Rose da giardino e agrumi nei centrotavola',
          'Ricevimento nella limonaia a lume di candela',
        ],
        credits: {
          photography: 'Nome Fotografo · Lucca',
          floral: 'Nome Studio Floreale · Lucca',
          venue: 'Villa Storica, campagna lucchese',
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'emma-nathan',
        category: 'countryside' as PortfolioCategory,
        featured: false,
        couple: 'Emma & Nathan',
        hometown: 'San Francisco, CA',
        venue: 'Tenuta Vinicola nel Chianti',
        location: 'Greve in Chianti',
        season: 'Ottobre',
        guests: '110',
        style: 'Festa della Vendemmia',
        tags: ['Festa della Vendemmia', 'Tenuta Vinicola', '110 Ospiti'],
        image: 'La coppia tra le vigne durante la vendemmia, cesti d’uva accanto',
        excerpt: 'Una celebrazione in piena vendemmia in una cantina di famiglia del Chianti.',
        story: [
          'Appassionati di vino della Napa Valley, Emma e Nathan volevano sposarsi durante la vendemmia. Abbiamo collaborato con una tenuta di famiglia le cui cantine risalgono a quattro generazioni fa.',
          'Al mattino gli ospiti hanno partecipato alla raccolta, poi la cerimonia nel cortile e una cena in cui ogni portata era abbinata a un vino della tenuta. La notte si è chiusa attorno al fuoco con vin santo e cantucci.',
        ],
        gallery: [
          'Cerimonia nel cortile tra archi in pietra',
          'Ritratto della coppia nella barricaia',
          'Tavola ispirata alla vendemmia con uva e fichi',
          'Serata attorno al braciere',
        ],
        credits: {
          photography: 'Nome Fotografo · Firenze',
          floral: 'Nome Studio Floreale · Chianti',
          venue: 'Tenuta di Famiglia, Greve in Chianti',
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'ava-lucas',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Ava & Lucas',
        hometown: 'Seattle, WA',
        venue: 'Cappella in Collina',
        location: "Pienza, Val d'Orcia",
        season: 'Aprile',
        guests: '12',
        style: 'Elopement',
        tags: ['Elopement', 'Cerimonia in Cappella', '12 Ospiti'],
        image: 'La coppia davanti a una piccola cappella in pietra all’alba',
        excerpt: "Una cerimonia all'alba per dodici persone in una cappella sopra la valle.",
        story: [
          "Ava e Lucas volevano accanto a sé solo i genitori e gli amici più cari. Abbiamo trovato una minuscola cappella romanica su una collina vicino a Pienza e programmato la cerimonia all'alba, quando la valle si riempie di nebbia.",
          'Poi il gruppo è sceso a piedi fino a un casale per una lunga colazione diventata pranzo — dolci fatti in casa, pecorino e prosecco sotto un pergolato di glicine.',
        ],
        gallery: [
          "Nebbia che sale sulla valle all'alba",
          'Le promesse nella cappella in pietra',
          'Pergolato di glicine apparecchiato per il brunch',
          'La coppia tra i campi di grano primaverili',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Montepulciano',
          venue: "Cappella Privata, Val d'Orcia",
          planning: 'Tuscan Promise',
        },
      },
      {
        slug: 'claire-benjamin',
        category: 'intimate' as PortfolioCategory,
        featured: false,
        couple: 'Claire & Benjamin',
        hometown: 'Washington, DC',
        venue: 'Palazzo Privato',
        location: 'Siena',
        season: 'Luglio',
        guests: '30',
        style: 'Cena a Lume di Candela',
        tags: ['Cena a Lume di Candela', 'Palazzo in Città', '30 Ospiti'],
        image: 'Tavola a lume di candela in un salone affrescato',
        excerpt: 'Un palazzo affrescato, trenta ospiti e una cena indimenticabile a Siena.',
        story: [
          'Claire e Benjamin desideravano un matrimonio intimo in città, con l’atmosfera di una cena privata. Un palazzo di famiglia a pochi passi da Piazza del Campo ci ha aperto i suoi saloni affrescati per una sera.',
          "Dopo la cerimonia nel giardino del cortile, gli ospiti si sono seduti per una cena a lume di candela sotto i soffitti dipinti, con ogni portata presentata dallo chef. La serata si è conclusa con una passeggiata nelle silenziose vie medievali.",
        ],
        gallery: [
          'Cerimonia in un giardino nascosto in città',
          'Ritratto della coppia in una via medievale di Siena',
          'Candele e dettaglio degli affreschi sopra la tavola',
          'Passeggiata notturna in Piazza del Campo',
        ],
        credits: {
          photography: 'Nome Fotografo · Siena',
          floral: 'Nome Studio Floreale · Siena',
          venue: 'Palazzo Privato, Siena',
          planning: 'Tuscan Promise',
        },
      },
    ],
    cta: {
      eyebrow: 'La Prossima Storia',
      title: 'Immaginate la *vostra* celebrazione toscana',
      text: 'Ogni matrimonio qui è iniziato con un semplice messaggio. Raccontateci il vostro — la stagione, il luogo, l’atmosfera — e al resto pensiamo noi.',
      button: 'Verifica la Disponibilità',
      note: 'Prima consulenza gratuita di 30 minuti',
    },
  },

  /* ─────────────────────────── About ─────────────────────────── */

  aboutPage: {
    meta: { title: 'Chi Sono' },
    hero: {
      eyebrow: 'Lo Studio',
      title: 'Un cuore americano, una casa *toscana*',
      role: 'Caroline — Fondatrice & Lead Planner',
      paragraphs: [
        'Sono arrivata a Firenze da studentessa, con un quaderno di schizzi e un piano di un semestre. Dodici anni dopo sono ancora qui — sposata con un fiorentino, mamma di due bambini bilingui, e organizzo matrimoni nella campagna di cui mi sono innamorata.',
        "Prima di Tuscan Promise ho lavorato sei anni nell'ospitalità e negli eventi a New York, imparando ciò che le coppie americane si aspettano: reattività, trasparenza e un piano di cui fidarsi. In Italia ho imparato il resto — la pazienza, le relazioni e l'arte del pranzo lungo.",
        'Tuscan Promise unisce questi due mondi. Sono la persona che risponde alle vostre email sul vostro fuso orario, tratta con i fornitori nella loro lingua e resta al vostro fianco nel grande giorno, perché ogni dettaglio sembri naturale.',
      ],
      signature: 'Caroline',
      image: 'Ritratto della fondatrice — seduta sui gradini di una villa, luce morbida del pomeriggio',
      facts: [
        { value: '12', label: 'Anni in Toscana' },
        { value: '140+', label: 'Matrimoni organizzati' },
        { value: '60+', label: 'Partner locali di fiducia' },
      ],
    },
    method: {
      eyebrow: 'Il Metodo Tuscan Promise',
      title: 'Quattro passi, un percorso *senza pensieri*',
      intro: 'Una struttura chiara e collaudata che vi tiene informati e sempre al centro — dalla prima chiamata all’ultimo ballo.',
      steps: [
        {
          number: '01',
          title: 'Visione & Budget',
          timing: '12–18 mesi prima',
          text: 'Iniziamo con una conversazione approfondita su priorità, esperienza degli ospiti e investimento, che traduciamo in un budget dettagliato in USD/EUR e in un piano realistico.',
        },
        {
          number: '02',
          title: 'Ricerca della Location',
          timing: '10–16 mesi prima',
          text: 'Una selezione di ville, tenute e borghi in linea con la vostra visione, con note sincere, visite video in diretta e sopralluoghi accompagnati quando venite in Italia.',
        },
        {
          number: '03',
          title: 'Design & Selezione Fornitori',
          timing: '4–12 mesi prima',
          text: 'Moodboard, degustazioni e revisioni del design, insieme ai fotografi, fioristi e chef di cui ci fidiamo — ogni contratto negoziato e tradotto.',
        },
        {
          number: '04',
          title: 'La Settimana del Matrimonio',
          timing: 'La settimana stessa',
          text: "Il nostro team sul posto guida ogni momento, dall'aperitivo di benvenuto al brunch di saluto, così voi e le vostre famiglie potrete semplicemente esserci.",
        },
      ],
    },
    values: {
      eyebrow: 'I Valori dello Studio',
      title: 'Ciò che *promettiamo*, sempre',
      intro: 'Tre principi guidano ogni decisione che prendiamo per voi.',
      image: 'Paesaggio — luce del mattino sulle colline del Chianti, filari di vigne',
      items: [
        {
          title: 'Trasparenza Totale',
          text: 'Budget dettagliati, contratti chiari e consigli sinceri — anche quando la risposta sincera è "non questa".',
        },
        {
          title: 'Toscana Autentica',
          text: 'Tenute di famiglia, artigiani locali e menu di stagione che raccontano la Toscana vera, non una scenografia.',
        },
        {
          title: 'Cura Serena e Personale',
          text: 'Una planner dedicata, sul vostro fuso orario, che conosce la vostra storia e vive il vostro matrimonio come se fosse il suo.',
        },
      ],
    },
    cta: {
      eyebrow: 'Conosciamoci',
      title: 'Mi piacerebbe ascoltare la vostra *storia*',
      text: 'Raccontatemi di voi due e della celebrazione che immaginate. Leggo personalmente ogni richiesta e rispondo entro due giorni lavorativi.',
      button: 'Verifica la Disponibilità',
      note: 'Prima consulenza gratuita di 30 minuti',
    },
  },

  /* ─────────────────────────── Inquire ─────────────────────────── */

  inquirePage: {
    meta: { title: 'Contatti' },
    intro: {
      eyebrow: 'Contatti',
      title: 'Creiamo qualcosa di *bellissimo*',
      text: 'Grazie per aver pensato a Tuscan Promise. Condividete qualche dettaglio sulla vostra celebrazione: vi risponderò personalmente con disponibilità, idee e un quadro sincero di come potrebbe essere il vostro matrimonio.',
      emailLabel: 'Email',
      locationLabel: 'Studio',
      location: 'Firenze, Toscana · Italia',
      responseLabel: 'Tempi di risposta',
      response: 'Rispondiamo personalmente entro 24–48 ore',
      timezoneLabel: 'Fusi orari',
      timezone:
        'Firenze è 6 ore avanti rispetto a New York e 9 rispetto a Los Angeles. Le chiamate si fissano tra le 8:00 e le 20:00, ora della costa est.',
      florenceTime: 'Ora a Firenze',
      quote: 'I matrimoni più belli iniziano con una conversazione, non con un contratto.',
    },
    form: {
      title: 'Raccontateci la vostra *celebrazione*',
      requiredNote: 'I campi contrassegnati da * sono obbligatori.',
      fields: {
        coupleNames: { label: 'Nomi della coppia', placeholder: 'es. Olivia & James' },
        email: { label: 'Email', placeholder: 'voi@esempio.com' },
        phone: { label: 'Telefono / WhatsApp', placeholder: '+39 000 000 0000' },
        date: { label: 'Data o stagione preferita', placeholder: "es. giugno 2027, oppure flessibili in autunno" },
        region: {
          label: 'Zona della Toscana',
          placeholder: 'Seleziona una zona',
          options: [
            { value: 'florence', label: 'Firenze & Fiesole' },
            { value: 'chianti', label: 'Chianti' },
            { value: 'val-dorcia', label: "Val d'Orcia" },
            { value: 'siena', label: 'Siena' },
            { value: 'lucca', label: 'Lucca' },
            { value: 'undecided', label: 'Non lo sappiamo ancora' },
          ],
        },
        guests: {
          label: 'Numero di ospiti stimato',
          placeholder: 'Seleziona il numero di ospiti',
          options: [
            { value: 'under-30', label: 'Meno di 30' },
            { value: '30-60', label: '30–60' },
            { value: '60-100', label: '60–100' },
            { value: '100-150', label: '100–150' },
            { value: '150-plus', label: 'Oltre 150' },
          ],
        },
        service: {
          label: 'Servizio di interesse',
          placeholder: 'Seleziona un servizio',
          options: [
            { value: 'full-service', label: 'Organizzazione Completa & Design' },
            { value: 'partial-planning', label: 'Organizzazione Parziale & Styling' },
            { value: 'day-management', label: 'Coordinamento del Giorno' },
            { value: 'undecided', label: 'Non lo sappiamo ancora' },
          ],
        },
        budget: {
          label: 'Budget complessivo stimato',
          placeholder: 'Seleziona una fascia',
          options: [
            { value: 'under-50k', label: 'Meno di €50.000' },
            { value: '50-100k', label: '€50.000–€100.000' },
            { value: '100-150k', label: '€100.000–€150.000' },
            { value: '150-250k', label: '€150.000–€250.000' },
            { value: '250k-plus', label: 'Oltre €250.000' },
          ],
        },
        timezone: {
          label: 'Il vostro fuso orario',
          placeholder: 'Seleziona il fuso orario',
          options: [
            { value: 'et', label: 'USA Est (ET)' },
            { value: 'ct', label: 'USA Centrale (CT)' },
            { value: 'mt', label: 'USA Montagne (MT)' },
            { value: 'pt', label: 'USA Pacifico (PT)' },
            { value: 'akht', label: 'Alaska / Hawaii' },
            { value: 'europe', label: 'Europa' },
            { value: 'other', label: 'Altro' },
          ],
        },
        vision: {
          label: 'La vostra visione',
          placeholder: "Raccontateci di voi due, dell'atmosfera che immaginate e di ciò che già sapete di amare.",
        },
      },
      submit: 'Invia la Richiesta',
      submitting: 'Invio in corso…',
      privacy: 'I vostri dati sono usati solo per rispondere alla richiesta e non vengono mai condivisi.',
      errors: {
        required: 'Compila questo campo.',
        email: 'Inserisci un indirizzo email valido.',
        select: "Scegli un'opzione.",
        phone: 'Inserisci un numero di telefono valido.',
        summary: 'Controlla i campi evidenziati.',
        failed: "Si è verificato un errore durante l'invio. Riprova o scrivici direttamente.",
      },
    },
    success: {
      eyebrow: 'Richiesta Ricevuta',
      title: 'Grazie, {names}',
      text: 'La vostra richiesta è al sicuro con noi. La leggerò personalmente e vi risponderò entro 24–48 ore con disponibilità e qualche prima idea.',
      summaryTitle: 'I vostri dettagli',
      nextTitle: 'I prossimi passi',
      steps: [
        'Una risposta personale entro 24–48 ore',
        'Una consulenza conoscitiva gratuita di 30 minuti',
        'Una proposta su misura con budget dettagliato',
      ],
      primary: 'Esplora il Portfolio',
      secondary: "Invia un'Altra Richiesta",
    },
  },

  /* ─────────────────────────── 404 ─────────────────────────── */

  notFound: {
    meta: { title: 'Pagina non trovata' },
    eyebrow: '404',
    title: 'Questa strada porta *altrove*',
    text: 'La pagina che cercavi è stata spostata o non esiste più. Lascia che ti riaccompagniamo.',
    cta: 'Torna alla Home',
  },
}

export const translations: Record<Lang, Translation> = { en, it }
