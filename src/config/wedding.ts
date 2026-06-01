import type { GuideConfig, Language, MenuCategory, ProgrammeItem, Translations } from '@/src/types/wedding'

// ─────────────────────────────────────────────
// COUPLE
// ─────────────────────────────────────────────
export const couple = {
  groom: 'Amine',
  bride: 'Cyrine',
}

// ─────────────────────────────────────────────
// EVENT
// ─────────────────────────────────────────────
export const event = {
  isoDate: '2026-10-03T16:00:00',
  startTime: '16:00',
  dateDisplay: {
    fr: '3 Octobre 2026',
    en: 'October 3rd, 2026',
    ar: '٣ أكتوبر ٢٠٢٦',
  },
}

// ─────────────────────────────────────────────
// VENUE
// ─────────────────────────────────────────────
export const venue = {
  name: 'Mawazine',
  address: {
    fr: 'Ksar Hellal, Monastir, Tunisie',
    en: 'Ksar Hellal, Monastir, Tunisia',
    ar: 'قصر هلال، المنستير، تونس',
  },
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d458.04759482988106!2d10.880307604943825!3d35.6581747070342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130211a3715d6e43%3A0xca62ffa414d73f66!2sMawazine%20Ksar%20Hellal!5e1!3m2!1sfr!2sfr!4v1780264109596!5m2!1sfr!2sfr',
  mapsUrl: 'https://maps.google.com/?q=Mawazine+Ksar+Hellal+Monastir',
}

// ─────────────────────────────────────────────
// DRESS CODE  ← update when decided
// ─────────────────────────────────────────────
export const dressCode = {
  fr: 'Tenue de soirée',
  en: 'Evening attire',
  ar: 'زي سهرة',
}

// ─────────────────────────────────────────────
// MEDIA
// heroPhotos / couplePhotos : add filenames after dropping files in public/
// aminePhoto / cyrinePhoto  : individual portraits for the love story section
// classPhoto                : class photo 2006/2007 for the love story section
// ─────────────────────────────────────────────
export const media = {
  heroVideoEnabled: true,
  heroVideoSrc: '/video/video.mp4',
  heroPhotos: ['/couple/1.jpg', '/couple/2.jpg', '/couple/3.jpg', '/couple/4.jpg', '/couple/5.jpg', '/couple/6.jpg', '/couple/amine_cyrine.jpg'] as string[],
  aminePhoto: '/couple/amine1.jpg' as string,
  cyrinePhoto: '/couple/cyrine1.jpg' as string,
  classPhoto: '/couple/class-2006.jpg' as string,
  couplePhotos: ['/couple/1.jpg', '/couple/2.jpg', '/couple/3.jpg', '/couple/4.jpg', '/couple/5.jpg', '/couple/6.jpg', '/couple/amine_cyrine.jpg'] as string[],
}

// ─────────────────────────────────────────────
// PASSWORD GATE
// codes       : all valid codes (case-insensitive, accents ignored)
// guideCodes  : codes that unlock the Guide Touristique page + force French
//
// Current codes:
//   AMINE2026, CYRINE2026, FANTAR_2026, ADMIN  → standard access
//   BIENVENUE À NOTRE MARIAGE                  → French guests, unlocks guide touristique
//   AMINE&CYRINE                               → French mode, no guide
// ─────────────────────────────────────────────
export const auth = {
  enabled: true,
  codes: [
    'AMINE2026',
    'CYRINE2026',
    'FANTAR_2026',
    'ADMIN',
    'BIENVENUE À NOTRE MARIAGE', // give to French guests — unlocks guide page
    'AMINE&CYRINE',              // gives French interface, no guide page
  ],
  guideCodes: ['BIENVENUE À NOTRE MARIAGE','AMINE&CYRINE'],
}

// ─────────────────────────────────────────────
// WHATSAPP  ← replace with your real number (international format, no spaces)
// ─────────────────────────────────────────────
export const whatsapp = {
  number: '+33744846483',
  message: 'Salut Amine & Cyrine, je vous contacte depuis votre invitation de mariage ! J\'ai une question / un message pour vous :',
}

// ─────────────────────────────────────────────
// FORMSPREE  ← replace YOUR_ID with the endpoint ID from formspree.io
// ─────────────────────────────────────────────
export const formspree = {
  endpointId: 'xaqkrwzn', // ← replace with your Formspree endpoint ID
}

export const rsvp = {
  maxAttendees: 12,
}

// ─────────────────────────────────────────────
// PROGRAMME  ← update when finalised
// ─────────────────────────────────────────────
export const programme: ProgrammeItem[] = [
  {
    time: '16:00',
    label: { fr: 'Accueil des invités', en: 'Guest arrival', ar: 'استقبال الضيوف' },
    highlight: true,
  },
  {
    time: '16:30',
    label: { fr: 'Cérémonie', en: 'Ceremony', ar: 'مراسم الزفاف' },
  },
  {
    time: '17:30',
    label: { fr: 'Cocktail & Séance photo', en: 'Cocktail & Photo session', ar: 'كوكتيل وجلسة تصوير' },
  },
  {
    time: '19:00',
    label: { fr: 'Dîner', en: 'Dinner', ar: 'العشاء' },
  },
  {
    time: '20:30',
    label: { fr: 'Soirée & Musique', en: 'Evening & Music', ar: 'سهرة وموسيقى' },
  },
  {
    time: '00:00',
    label: { fr: 'Fin de la soirée', en: 'End of evening', ar: 'نهاية الحفل' },
  },
]

// ─────────────────────────────────────────────
// MENU  ← update with final content
// ─────────────────────────────────────────────
export const menu: MenuCategory[] = [
  {
    icon: '🍮',
    name: { fr: 'Pâtisseries tunisiennes', en: 'Tunisian pastries', ar: 'الحلويات التونسية' },
    items: [
      { fr: 'Makroudh au miel', en: 'Honey Makroudh', ar: 'مقروض بالعسل' },
      { fr: 'Baklawa aux amandes', en: 'Almond Baklawa', ar: 'بقلاوة باللوز' },
      { fr: 'Samsa', en: 'Samsa', ar: 'سمسة' },
      { fr: 'Kaak Warka', en: 'Kaak Warka', ar: 'كعك الورقة' },
      { fr: 'Griwech', en: 'Griwech', ar: 'قريوش' },
    ],
  },
  {
    icon: '🥙',
    name: { fr: 'Salés tunisiens', en: 'Tunisian savoury bites', ar: 'المالحات التونسية' },
    items: [
      { fr: 'Brik à l\'œuf', en: 'Egg Brik', ar: 'بريك بالبيض' },
      { fr: 'Fricassé', en: 'Fricassé', ar: 'فريكاسيه' },
      { fr: 'Tajine tunisien', en: 'Tunisian Tajine', ar: 'طاجين تونسي' },
      { fr: 'Sambousek', en: 'Sambousek', ar: 'سمبوسك' },
      { fr: 'Kafteji', en: 'Kafteji', ar: 'كفتاجي' },
    ],
  },
  {
    icon: '🥤',
    name: { fr: 'Boissons & Jus', en: 'Drinks & Juices', ar: 'المشروبات والعصائر' },
    items: [
      { fr: 'Jus de fraise', en: 'Strawberry juice', ar: 'عصير فراولة' },
      { fr: 'Jus de kiwi', en: 'Kiwi juice', ar: 'عصير كيوي' },
      { fr: 'Citronnade', en: 'Lemonade', ar: 'ليموناضة' },
      { fr: 'Eau pétillante', en: 'Sparkling water', ar: 'ماء فوار' },
      { fr: 'Eau plate', en: 'Still water', ar: 'ماء عادي' },
    ],
  },
]

// ─────────────────────────────────────────────
// GUIDE TOURISTIQUE (French only — shown to guests with guide code)
// ─────────────────────────────────────────────
export const guideContent: GuideConfig = {
  pageTitle: 'Guide Touristique',
  pageSubtitle: 'Tout ce qu\'il faut savoir pour votre aventure tunisienne — parce qu\'on veut que vous arriviez au mariage, pas seulement en Tunisie 😄',
  sections: [
    {
      emoji: '✈️',
      title: 'Se rendre au mariage',
      intro: 'Le mariage a lieu à Ksar Hellal, Monastir — une ville côtière à ~160 km de Tunis. Voici vos options :',
      tips: [
        {
          title: 'Le train SNCFT ★ (recommandé)',
          description: 'Tunis → Sousse → Monastir. Comptez ~2h, climatisé, peu cher et le paysage côtier est beau. Partez depuis la gare de Tunis-Centrale. Ponctuel (à l\'heure tunisienne près 😉).',
        },
        {
          title: 'Le louage',
          description: 'Le taxi collectif tunisien par excellence — véhicules pour 8 personnes qui partent dès qu\'ils sont pleins, sans horaire fixe. Plus flexible, mais le confort est... disons authentique. L\'expérience en vaut la chandelle.',
        },
        {
          title: 'Taxi / Bolt',
          description: 'Disponibles dans toutes les grandes villes. Bolt (l\'Uber local) est très utilisé à Tunis, Sousse et Monastir. Pratique pour les courts trajets en ville.',
        },
        {
          title: 'Location de voiture',
          description: 'Idéal pour explorer à votre rythme. Disponible à l\'aéroport de Tunis-Carthage et à Monastir. Les routes côtières sont superbes — prenez votre temps.',
        },
      ],
    },
    {
      emoji: '🏨',
      title: 'Où dormir',
      intro: 'Trois villes idéalement situées, selon votre envie :',
      tips: [
        {
          title: 'Monastir — Le plus proche (recommandé)',
          description: 'À 10 minutes du Mawazine. Ribat historique, médina, marina, plages de sable fin. Hôtels de bord de mer avec vue sur la Méditerranée. Le plus pratique pour le jour J — pas d\'excuse pour être en retard 😄',
        },
        {
          title: 'Sousse — La grande ville (30 min)',
          description: 'Plus grande, plus de choix d\'hôtels, vie animée. Médina inscrite à l\'UNESCO, plages sur plusieurs kilomètres, excellents restaurants. Parfait si vous voulez une base dynamique.',
        },
        {
          title: 'Mahdia — Le charme authentique (45 min)',
          description: 'Moins touristique, plus calme, plages paradisiaques. Pour ceux qui veulent souffler entre deux festivités. Un vrai coup de cœur — cherchez "vue mer" sur Airbnb.',
        },
        {
          title: 'Airbnb',
          description: 'Excellent rapport qualité-prix dans les trois villes. Les appartements "vue mer" à Sousse ou Monastir sont incroyables pour le prix. Réservez à l\'avance — début octobre est encore haute saison.',
        },
      ],
    },
    {
      emoji: '🍽️',
      title: 'Les plats à absolument tester',
      intro: 'Mettez de côté votre régime — vous êtes en Tunisie. ⚠️ Avertissement officiel : les Tunisiens mettent de la harissa partout. Absolument partout. Vous voilà prévenus.',
      tips: [
        {
          title: 'Brik à l\'œuf',
          description: 'Crêpe feuilletée croustillante, fourrée à l\'œuf (et parfois thon, câpres, persil). Se mange chaud, ça coule partout, c\'est parfait. Le plat-test numéro 1 — si vous ne le mangez pas, c\'est comme si vous n\'étiez pas venus.',
        },
        {
          title: 'Lablabi',
          description: 'Soupe de pois chiches avec harissa, citron, pain rassis et œuf poché. Le plat du peuple, la gloire absolue. À manger tôt le matin ou tard la nuit — les deux sont valides.',
        },
        {
          title: 'Couscous au poisson',
          description: 'Monastir est une ville côtière — le poisson est frais du matin. Semoule parfumée, légumes mijotés, poisson grillé. Prévoyez une sieste. Non, sérieusement.',
        },
        {
          title: 'Fricassée',
          description: 'Le sandwich tunisien qui redéfinit le concept de sandwich. Petit pain frit garni de thon, pommes de terre, harissa, olives et câpres. Oubliez le jambon-beurre pour quelques jours.',
        },
        {
          title: 'Makroudh de Monastir',
          description: 'La pâtisserie locale à la semoule, aux dattes et au miel. Monastir est réputée pour les meilleurs makroudh du pays. Rapportez-en dans vos valises — et sur le siège voisin dans l\'avion si besoin.',
        },
        {
          title: 'Bambalouni',
          description: 'Beignet rond frit, saupoudré de sucre glace. À déguster chaud dans la rue, les doigts couverts de sucre. Le goûter des rois, le régime peut attendre.',
        },
        {
          title: 'Ojja & Chakchouka',
          description: 'Œufs pochés dans une sauce tomate-harissa, servis directement dans la casserole. Simple, généreux, addictif. Parfait pour le petit-déjeuner ou en entrée. Les larmes aux yeux ne sont pas toujours liées à la harissa.',
        },
      ],
    },
    {
      emoji: '🏛️',
      title: 'Sites & Monuments à visiter',
      intro: 'La région regorge de trésors historiques et de paysages à couper le souffle :',
      tips: [
        {
          title: 'Ribat de Monastir',
          description: 'Forteresse du VIIIe siècle avec vue panoramique sur la Méditerranée. Si le nom ne vous dit rien, vous l\'avez peut-être vu dans "La Vie de Brian" des Monty Python — il y a été tourné. Le coucher de soleil depuis les tours : inoubliable.',
        },
        {
          title: 'Mausolée de Bourguiba (Monastir)',
          description: 'Monument funéraire du premier président tunisien, architecturalement impressionnant avec ses dômes dorés. À 10 minutes à pied du centre. Se visite en 30 minutes, s\'oublie jamais.',
        },
        {
          title: 'La Médina de Sousse (UNESCO)',
          description: 'L\'une des médinas les mieux préservées d\'Afrique du Nord. Ruelles authentiques, artisans, mosquées historiques. Prévoyez 2-3h et résistez aux marchands de tapis — ou pas, c\'est vous qui voyez.',
        },
        {
          title: 'L\'Amphithéâtre d\'El Jem (UNESCO)',
          description: 'Troisième plus grand amphithéâtre romain du monde — oui, en plein milieu de la Tunisie. À 45 min de Monastir. Absolument saisissant, à l\'échelle du Colisée. Faites-y une détour, vous ne le regretterez pas.',
        },
        {
          title: 'La Marina de Monastir',
          description: 'Promenade au bord de l\'eau, bateaux de plaisance, cafés avec vue. Idéale pour les soirées avant ou après le mariage. Ambiance méditerranéenne garantie — soleil inclus.',
        },
        {
          title: 'Mahdia — le trésor caché',
          description: 'Cap d\'Afrique (bout du monde tunisien), médina authentique et moins touristique que Sousse, plages sauvages. Pour ceux qui veulent sortir des sentiers battus.',
        },
      ],
    },
    {
      emoji: '⛱️',
      title: 'Activités & Plaisirs',
      tips: [
        {
          title: 'La mer en octobre',
          description: 'La Méditerranée est à 23-24°C début octobre. Dernier bain de la saison dans une eau cristalline — un privilège absolu que vos amis en France vous envieront amèrement.',
        },
        {
          title: 'Les souks',
          description: 'Tapis berbères, poteries de Nabeul, bijoux en argent, épices, huile d\'olive. Les prix se négocient — c\'est une règle, pas une option. Soyez patients, souriants, et n\'acceptez jamais le premier prix.',
        },
        {
          title: 'Balade en bateau',
          description: 'Depuis le port de Monastir, excursions vers l\'île de Kuriat (réserve marine avec tortues de mer). Magnifique, mémorable, instagrammable au possible.',
        },
        {
          title: 'Quad dans les dunes',
          description: 'Plusieurs clubs autour de Sousse et Monastir proposent des sorties quad dans le désert et les dunes. Adrénaline garantie, décor de carte postale inclus.',
        },
        {
          title: 'Café turc dans la médina',
          description: 'Installez-vous dans un café de la médina, commandez un café turc serré et regardez la vie passer. L\'une des meilleures choses qui soit en Tunisie, et ça coûte 50 centimes.',
        },
      ],
    },
    {
      emoji: '💡',
      title: 'Infos pratiques',
      tips: [
        {
          title: 'Météo en octobre',
          description: '23-27°C le jour, 18-20°C le soir. Ensoleillé, pas trop chaud. Le mois parfait pour visiter la Tunisie. Prenez un léger gilet pour les soirées en bord de mer.',
        },
        {
          title: 'Monnaie',
          description: 'Dinar tunisien (TND). Changez à l\'aéroport ou en banque. Les cartes sont acceptées dans la plupart des hôtels et restaurants mais gardez du liquide pour les souks et petits restaurants.',
        },
        {
          title: 'Visa & Formalités',
          description: 'Les ressortissants français, belges, suisses et canadiens n\'ont pas besoin de visa pour un séjour touristique. Passeport valide suffisant. Vérifiez auprès de votre ambassade pour les autres nationalités.',
        },
        {
          title: 'Langue',
          description: 'L\'arabe est la langue officielle mais le français est très largement parlé — aucun problème pour communiquer. Quelques mots en arabe seront toujours très appréciés : "Chokran" (merci), "Samhini" (excusez-moi).',
        },
        {
          title: 'Sécurité',
          description: 'La région de Monastir/Sousse/Mahdia est sûre et très touristique. Restez simplement vigilant comme dans toute destination touristique, et faites confiance à votre instinct.',
        },
      ],
    },
  ],
  closingTitle: 'Et surtout... n\'oubliez pas pourquoi vous êtes là ! 🎊',
  closingText: 'On vous voit déjà : mer Méditerranée à 24°C, makroudh à la main, vue sur le Ribat... et là, une petite voix intérieure qui murmure "et si on achetait un appartement ici ?" — franchement, on comprend totalement.\n\nMais le 3 octobre, Amine & Cyrine comptent sur votre présence. Aucun coucher de soleil sur la Méditerranée, aussi spectaculaire soit-il, ne peut remplacer votre sourire ce soir-là. Profitez de la Tunisie, mangez trop, prenez trop de photos, négociez au souk — et soyez au Mawazine de Ksar Hellal avant 16h00 pétantes.\n\nÀ très bientôt ! 💛',
}

// ─────────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────────
export const translations: Record<Language, Translations> = {
  fr: {
    gate: {
      title: 'Invitation Privée',
      subtitle: 'Cette soirée est réservée à nos proches',
      placeholder: 'Votre code d\'invitation',
      button: 'Entrer',
      error: 'Code invalide. Veuillez réessayer.',
    },
    nav: {
      home: 'Accueil',
      programme: 'Programme',
      menu: 'Menu',
      guide: 'Guide Touristique',
    },
    hero: {
      tagline: 'Nous vous invitons à partager notre bonheur',
      cta: 'Confirmer ma présence',
    },
    countdown: {
      title: 'Avant le grand jour',
      days: 'Jours',
      hours: 'Heures',
      minutes: 'Minutes',
      seconds: 'Secondes',
      married: 'Nous sommes mariés ! ✦',
    },
    details: {
      title: 'Les Détails',
      date: 'Date',
      time: 'Heure de la cérémonie',
      venue: 'Lieu',
      dressCode: 'Dress Code',
      directions: 'Itinéraire',
    },
    loveStory: {
      title: 'Notre Histoire',
      amineName: 'Moi c\'est Amine',
      cyrineName: 'Moi c\'est Cyrine',
      classPhotoCaption: '2006 / 2007 — Notre première classe',
      body: 'Nous étions si proches l\'un de l\'autre — jeunes, innocents, avec un amour que nous ne comprenions pas encore nous-mêmes. Cyrine me présentait à sa famille avec ces mots simples : « C\'est mon futur mari » — et tout le monde riait de notre innocence touchante. Nous nous connaissions depuis à peine un an, mais dans cette année nous partagions chaque journée, chaque secret, chaque rire.\n\nPuis Cyrine a déménagé, sans laisser de trace. Pas de réseaux sociaux à cette époque — nous avons perdu contact pendant quinze longues années.\n\nLe destin a fini par nous réunir. Nous avons reparlé de ces jours dorés et découvert à quel point nous étions pareils : nos pensées, notre façon d\'aimer, notre façon de vivre. Alors aujourd\'hui, nous avons décidé de continuer notre chemin ensemble — pour toujours, Inch\'Allah.\n\nSi vous avez reçu cette invitation et êtes arrivé jusqu\'ici, c\'est parce que vous comptez énormément pour nous. Nous vous attendons avec impatience le 3 octobre ! ♡',
    },
    rsvp: {
      title: 'Confirmer ma présence',
      subtitle: 'Nous serions ravis de vous avoir parmi nous',
      name: 'Nom complet',
      attendees: 'Nombre d\'invités',
      attendeesNote: 'Ce chiffre inclut tous vos accompagnants (conjoint, enfants, famille)',
      phone: 'Téléphone (optionnel)',
      allergies: 'Allergies alimentaires (optionnel)',
      notes: 'Message (optionnel)',
      submit: 'Confirmer ma présence',
      submitting: 'Envoi en cours…',
      successTitle: 'Merci !',
      successMessage: 'À bientôt le 3 octobre 2026 ! Nous avons hâte de célébrer ce moment avec vous. ✦',
      nameRequired: 'Veuillez entrer votre nom',
      attendeesRequired: 'Veuillez indiquer le nombre d\'invités',
      selectAttendees: 'Sélectionner',
    },
    programme: {
      title: 'Programme',
      punctualityBanner: 'La cérémonie commence à 16:00 précises — merci d\'être à l\'heure !',
    },
    menu: {
      title: 'Menu & Allergènes',
      subtitle: 'Un festin aux saveurs tunisiennes vous attend',
      allergyNote: 'Si vous avez des allergies alimentaires, veuillez l\'indiquer dans votre RSVP.',
      rsvpLink: 'Remplir le RSVP',
    },
    footer: {
      love: 'Nous vous attendons avec impatience',
    },
    whatsappTooltip: 'Une question ? Contactez-nous',
  },

  en: {
    gate: {
      title: 'Private Invitation',
      subtitle: 'This celebration is reserved for our loved ones',
      placeholder: 'Your invitation code',
      button: 'Enter',
      error: 'Invalid code. Please try again.',
    },
    nav: {
      home: 'Home',
      programme: 'Programme',
      menu: 'Menu',
      guide: 'Travel Guide',
    },
    hero: {
      tagline: 'We invite you to share our happiness',
      cta: 'Confirm attendance',
    },
    countdown: {
      title: 'Until the big day',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      married: 'We are married! ✦',
    },
    details: {
      title: 'The Details',
      date: 'Date',
      time: 'Ceremony time',
      venue: 'Venue',
      dressCode: 'Dress Code',
      directions: 'Get Directions',
    },
    loveStory: {
      title: 'Our Story',
      amineName: 'This is Amine',
      cyrineName: 'This is Cyrine',
      classPhotoCaption: '2006 / 2007 — Our first class',
      body: 'We were so close to each other — young and innocent, with a love we didn\'t yet understand ourselves. Cyrine introduced me to her family with simple words: "This is my future husband" — and everyone laughed at our adorable innocence. We had known each other for barely a year, yet in that year we shared every day, every secret, every laugh.\n\nThen Cyrine moved away, without a trace. No social media back then — we lost contact for fifteen long years.\n\nDestiny eventually brought us back together. We talked about those golden days and discovered just how similar we were: our thoughts, the way we love, the way we live. So today, we decided to continue our journey together — forever, Inshallah.\n\nIf you received this invitation and made it here, it\'s because you mean the world to us. We can\'t wait to see you on October 3rd! ♡',
    },
    rsvp: {
      title: 'Confirm your attendance',
      subtitle: 'We would love to have you with us',
      name: 'Full name',
      attendees: 'Number of guests',
      attendeesNote: 'This includes all your companions (spouse, children, family)',
      phone: 'Phone (optional)',
      allergies: 'Dietary allergies (optional)',
      notes: 'Message (optional)',
      submit: 'Confirm attendance',
      submitting: 'Sending…',
      successTitle: 'Thank you!',
      successMessage: 'See you on October 3rd, 2026! We cannot wait to celebrate with you. ✦',
      nameRequired: 'Please enter your name',
      attendeesRequired: 'Please indicate the number of guests',
      selectAttendees: 'Select',
    },
    programme: {
      title: 'Programme',
      punctualityBanner: 'The ceremony begins at 16:00 sharp — please arrive on time!',
    },
    menu: {
      title: 'Menu & Allergens',
      subtitle: 'A feast of Tunisian flavors awaits you',
      allergyNote: 'If you have any dietary allergies, please mention them in your RSVP.',
      rsvpLink: 'Fill RSVP',
    },
    footer: {
      love: 'We can\'t wait to see you',
    },
    whatsappTooltip: 'A question? Contact us',
  },

  ar: {
    gate: {
      title: 'دعوة خاصة',
      subtitle: 'هذه الاحتفالية مخصصة لأعزائنا',
      placeholder: 'رمز دعوتك',
      button: 'دخول',
      error: 'الرمز غير صحيح. يرجى المحاولة مجدداً.',
    },
    nav: {
      home: 'الرئيسية',
      programme: 'البرنامج',
      menu: 'القائمة',
      guide: 'دليل سياحي',
    },
    hero: {
      tagline: 'ندعوكم لمشاركة فرحتنا',
      cta: 'تأكيد حضوري',
    },
    countdown: {
      title: 'قبل اليوم الكبير',
      days: 'أيام',
      hours: 'ساعات',
      minutes: 'دقائق',
      seconds: 'ثوان',
      married: '!تزوجنا ✦',
    },
    details: {
      title: 'التفاصيل',
      date: 'التاريخ',
      time: 'موعد الحفل',
      venue: 'المكان',
      dressCode: 'كود اللباس',
      directions: 'الاتجاهات',
    },
    loveStory: {
      title: 'قصتنا',
      amineName: 'هذا أنا أمين',
      cyrineName: 'هذه أنا سيرين',
      classPhotoCaption: '٢٠٠٦ / ٢٠٠٧ — صفنا الأول',
      body: 'كنا قريبَين جداً من بعضنا — صغاراً وبريئَين، بحب لم نفهمه بعد. كانت سيرين تقدمني لعائلتها قائلةً: « هذا زوجي المستقبل » — فكان الجميع يضحك من براءتنا الجميلة. تعارفنا منذ عام واحد فقط، لكن في تلك السنة تقاسمنا كل يوم، وكل سر، وكل ضحكة.\n\nثم انتقلت سيرين بعيداً دون أن تترك أثراً. لم تكن هناك شبكات اجتماعية آنذاك — فقدنا التواصل لخمس عشرة سنة طويلة.\n\nثم أعادنا القدر إلى بعضنا. تحدثنا عن تلك الأيام الذهبية واكتشفنا كم نحن متشابهان: في أفكارنا، وطريقة حبنا، وطريقة حياتنا. فاليوم قررنا أن نواصل مسيرتنا معاً — إلى الأبد إن شاء الله.\n\nوإن كنتم قد تلقيتم هذه الدعوة ووصلتم إلى هنا، فلأنكم تعنون لنا الكثير. نحن في انتظاركم بفارغ الصبر يوم الثالث من أكتوبر ! ♡',
    },
    rsvp: {
      title: 'تأكيد الحضور',
      subtitle: 'يسعدنا وجودكم معنا',
      name: 'الاسم الكامل',
      attendees: 'عدد الضيوف',
      attendeesNote: 'يشمل هذا الرقم جميع مرافقيك (الزوج/الزوجة، الأطفال، العائلة)',
      phone: 'الهاتف (اختياري)',
      allergies: 'الحساسية الغذائية (اختياري)',
      notes: 'رسالة (اختياري)',
      submit: 'تأكيد الحضور',
      submitting: '…جارٍ الإرسال',
      successTitle: '!شكراً لك',
      successMessage: '.نراكم في ٣ أكتوبر ٢٠٢٦! لا يسعنا الانتظار للاحتفال معكم ✦',
      nameRequired: 'يرجى إدخال اسمك',
      attendeesRequired: 'يرجى تحديد عدد الضيوف',
      selectAttendees: 'اختر',
    },
    programme: {
      title: 'البرنامج',
      punctualityBanner: '!يبدأ الحفل في تمام الساعة 16:00 — نرجو الالتزام بالمواعيد',
    },
    menu: {
      title: 'القائمة والحساسية',
      subtitle: 'وليمة من النكهات التونسية في انتظاركم',
      allergyNote: 'إذا كانت لديك حساسية غذائية، يرجى ذكرها في استمارة الحضور.',
      rsvpLink: 'ملء استمارة الحضور',
    },
    footer: {
      love: 'نحن في انتظاركم بفارغ الصبر',
    },
    whatsappTooltip: 'هل لديك سؤال؟ تواصل معنا',
  },
}
