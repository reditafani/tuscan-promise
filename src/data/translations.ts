/**
 * Tuscan Promise — bilingual copy (EN / IT)
 * ------------------------------------------------------------------
 * Every headline, paragraph and label on the Home Page lives here.
 *
 * Editing notes
 * - Wrap a word or short phrase in *asterisks* to render it in
 *   italic Cormorant Garamond (use on 1–2 key words per heading).
 * - The Italian object is typed against the English one, so if you add
 *   a key to `en` TypeScript will remind you to add it to `it` as well.
 * - Image placeholder labels (`image`) describe the photograph that
 *   should eventually fill each frame.
 */

export type Lang = 'en' | 'it'

const en = {
  meta: {
    title: 'Tuscan Promise — Destination Weddings in Tuscany',
    description:
      "Destination wedding planning across Florence, Chianti, Val d'Orcia, Siena and Lucca, led by an American planner living in Tuscany.",
  },

  topBar: {
    brand: 'TUSCAN PROMISE',
    homeLabel: 'Tuscan Promise — home',
    languageLabel: 'Choose language',
    languages: { en: 'English', it: 'Italiano' },
  },

  hero: {
    eyebrow: 'Destination Wedding Planning · Tuscany, Italy',
    title: '*Timeless* Tuscan weddings, effortlessly planned from afar',
    subtitle:
      "An American planner on the ground in Florence, Chianti, Val d'Orcia, Siena and Lucca — fluent in your expectations and in Italian hospitality.",
    cta: 'Inquire About Your Date',
    secondaryCta: 'Discover Our Approach',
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
      'Each wedding we plan is shaped by its landscape — a Renaissance villa above Florence, a farmhouse estate in the Val d\'Orcia, a walled garden outside Lucca.',
    cards: [
      {
        couple: 'Olivia & James',
        venue: 'Villa di Maiano',
        location: 'Florence',
        tags: ['Black Tie', 'Garden Ceremony', '120 Guests'],
        image: 'Couple on the villa terrace with Florence skyline at dusk',
      },
      {
        couple: 'Sophie & Daniel',
        venue: "Val d'Orcia Estate",
        location: 'Siena',
        tags: ['Rustic Elegance', 'Vineyard Dinner', '75 Guests'],
        image: 'Long harvest table among the vines, candlelight and wildflowers',
      },
      {
        couple: 'Grace & Matthew',
        venue: 'Historic Villa',
        location: 'Lucca',
        tags: ['Romantic Classic', 'Lemon Garden', '90 Guests'],
        image: 'Bride walking through the limonaia, veil caught by the breeze',
      },
    ],
  },

  services: {
    eyebrow: 'The Signature Approach',
    title: 'Three ways to *begin* your Tuscan story',
    intro:
      'Whether you want every detail handled or a trusted hand on the day itself, each service is built around the same promise: clarity, care and genuine Italian craft.',
    items: [
      {
        number: '01',
        title: 'Full-Service Planning & Design',
        text: 'From venue scouting to the last dance, we design and orchestrate your entire celebration — creative direction, budget management, vendor curation and guest experience.',
        features: ['Venue search & site visits', 'Complete design & styling', 'Guest travel & welcome weekend'],
        ideal: 'Ideal for couples planning 12–18 months ahead',
      },
      {
        number: '02',
        title: 'Partial Planning & Styling',
        text: 'Already found your villa? We step in to refine the vision, source the right Tuscan artisans and bring a cohesive, editorial look to every moment.',
        features: ['Vendor sourcing & contracts', 'Design concept & moodboards', 'Timeline & logistics'],
        ideal: 'Ideal for couples with a venue secured',
      },
      {
        number: '03',
        title: 'Wedding Day Coordination',
        text: 'For couples who have planned beautifully on their own, we take the reins in the final weeks so you can be fully present on the day.',
        features: ['Final-month handover', 'Rehearsal & on-site direction', 'Vendor & family liaison'],
        ideal: 'Ideal for intimate & self-planned weddings',
      },
    ],
    note: 'Every collection includes bilingual contracts, itemized USD/EUR budgets and a dedicated planner on the ground.',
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
      'I grew up in Charleston, fell in love with Florence during a semester abroad, and never quite left. More than a decade later, Tuscany is home — and helping couples from across the United States celebrate here is my life\'s work.',
      'I understand the questions you will have because I once had them too. My role is to be your advocate on the ground: negotiating with care, protecting your budget, and opening the doors to family-run estates and artisans most visitors never meet.',
    ],
    facts: [
      { value: '12', label: 'Years living in Tuscany' },
      { value: '140+', label: 'Weddings planned' },
      { value: 'EN · IT', label: 'Fluent in both' },
    ],
    signature: 'Caroline',
    cta: 'Schedule a Call',
    image: 'Founder portrait — natural light, Florentine courtyard',
  },

  closing: {
    eyebrow: 'Now Booking 2027 & 2028',
    title: "Let's begin your *Tuscan* chapter",
    text: 'Tell us your season, your guest count and the feeling you imagine. We reply personally within two business days with availability and next steps.',
    cta: 'Inquire About Your Date',
    note: 'Complimentary 30-minute discovery call',
  },

  footer: {
    tagline: 'Destination wedding planning across Tuscany, from an American planner who calls it home.',
    baseLabel: 'Based in',
    base: 'Florence, Tuscany · Italy',
    regionsLabel: 'Planning across',
    regions: "Florence · Chianti · Val d'Orcia · Siena · Lucca",
    languageLabel: 'Language',
    copyright: 'Tuscan Promise. All rights reserved.',
    backToTop: 'Back to top',
  },

  placeholder: {
    tag: 'Photo',
  },
}

export type Translation = typeof en

const it: Translation = {
  meta: {
    title: 'Tuscan Promise — Matrimoni in Toscana',
    description:
      "Organizzazione di matrimoni a Firenze, nel Chianti, in Val d'Orcia, a Siena e a Lucca, guidata da una wedding planner americana che vive in Toscana.",
  },

  topBar: {
    brand: 'TUSCAN PROMISE',
    homeLabel: 'Tuscan Promise — home',
    languageLabel: 'Scegli la lingua',
    languages: { en: 'English', it: 'Italiano' },
  },

  hero: {
    eyebrow: 'Destination Wedding Planning · Toscana, Italia',
    title: 'Matrimoni toscani *senza tempo*, organizzati con leggerezza da lontano',
    subtitle:
      "Una wedding planner americana sul posto tra Firenze, Chianti, Val d'Orcia, Siena e Lucca — fluente nelle vostre aspettative e nell'ospitalità italiana.",
    cta: 'Verifica la Disponibilità',
    secondaryCta: 'Scopri il Nostro Metodo',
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
    cards: [
      {
        couple: 'Olivia & James',
        venue: 'Villa di Maiano',
        location: 'Firenze',
        tags: ['Black Tie', 'Cerimonia in Giardino', '120 Ospiti'],
        image: 'Coppia sulla terrazza della villa con lo skyline di Firenze al tramonto',
      },
      {
        couple: 'Sophie & Daniel',
        venue: "Tenuta in Val d'Orcia",
        location: 'Siena',
        tags: ['Eleganza Rustica', 'Cena in Vigna', '75 Ospiti'],
        image: 'Lunga tavolata tra i filari, candele e fiori di campo',
      },
      {
        couple: 'Grace & Matthew',
        venue: 'Villa Storica',
        location: 'Lucca',
        tags: ['Classico Romantico', 'Giardino dei Limoni', '90 Ospiti'],
        image: 'La sposa attraversa la limonaia, il velo mosso dalla brezza',
      },
    ],
  },

  services: {
    eyebrow: 'Il Nostro Metodo',
    title: 'Tre modi per *iniziare* la vostra storia toscana',
    intro:
      "Che desideriate affidarci ogni dettaglio o avere una guida di fiducia nel giorno stesso, ogni servizio nasce dalla stessa promessa: chiarezza, cura e autentico artigianato italiano.",
    items: [
      {
        number: '01',
        title: 'Organizzazione Completa & Design',
        text: "Dalla ricerca della location all'ultimo ballo, progettiamo e dirigiamo l'intera celebrazione — direzione creativa, gestione del budget, selezione dei fornitori ed esperienza degli ospiti.",
        features: ['Ricerca location & sopralluoghi', 'Design & styling completo', 'Viaggio ospiti & weekend di benvenuto'],
        ideal: 'Ideale per chi pianifica con 12–18 mesi di anticipo',
      },
      {
        number: '02',
        title: 'Organizzazione Parziale & Styling',
        text: 'Avete già trovato la vostra villa? Interveniamo per affinare la visione, scegliere gli artigiani toscani giusti e dare a ogni momento uno stile coerente ed editoriale.',
        features: ['Selezione fornitori & contratti', 'Concept & moodboard', 'Tempistiche & logistica'],
        ideal: 'Ideale per chi ha già scelto la location',
      },
      {
        number: '03',
        title: 'Coordinamento del Giorno',
        text: 'Per le coppie che hanno organizzato tutto con cura, prendiamo le redini nelle ultime settimane, così potrete vivere ogni istante del vostro giorno.',
        features: ["Passaggio di consegne nell'ultimo mese", 'Prove & regia sul posto', 'Contatto con fornitori & famiglie'],
        ideal: 'Ideale per matrimoni intimi & auto-organizzati',
      },
    ],
    note: 'Ogni servizio include contratti bilingui, budget dettagliati in USD/EUR e una planner dedicata sul posto.',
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
    cta: 'Prenota una Chiamata',
    image: 'Ritratto della fondatrice — luce naturale, cortile fiorentino',
  },

  closing: {
    eyebrow: 'Date Disponibili 2027 & 2028',
    title: 'Iniziamo il vostro capitolo *toscano*',
    text: "Raccontateci la stagione, il numero di ospiti e l'atmosfera che immaginate. Rispondiamo personalmente entro due giorni lavorativi con disponibilità e prossimi passi.",
    cta: 'Verifica la Disponibilità',
    note: 'Prima consulenza gratuita di 30 minuti',
  },

  footer: {
    tagline: "Wedding planning in tutta la Toscana, da una planner americana che l'ha scelta come casa.",
    baseLabel: 'Sede',
    base: 'Firenze, Toscana · Italia',
    regionsLabel: 'Organizziamo a',
    regions: "Firenze · Chianti · Val d'Orcia · Siena · Lucca",
    languageLabel: 'Lingua',
    copyright: 'Tuscan Promise. Tutti i diritti riservati.',
    backToTop: 'Torna su',
  },

  placeholder: {
    tag: 'Foto',
  },
}

export const translations: Record<Lang, Translation> = { en, it }
