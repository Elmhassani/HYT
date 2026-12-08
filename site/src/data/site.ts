// Toutes les infos et tous les textes du site, en français et en anglais.
// Pour changer un numéro, un prix ou une phrase : c'est ici.

export type Lang = 'fr' | 'en';

// Coordonnées du studio.
// `whatsapp` = chiffres seulement, indicatif compris (212…), sans + ni espaces.
// `telephone` = numéro pour les appels, au format international.
// L'e-mail est provisoire : à remplacer par une adresse au nom du domaine quand il existera.
export const site = {
  nom: '1.2studio',
  slogan: 'Tswira li katbi3.',
  whatsapp: '212609930763',
  whatsappAffiche: '06 09 93 07 63',
  telephone: '+212631324494',
  telephoneAffiche: '06 31 32 44 94',
  email: '12studio@gmail.com',
  instagram: '@1.2STUDIO',
  instagramUrl: 'https://www.instagram.com/1.2studio/',
  zones: "TETOUAN · MARTIL · CABO NEGRO · M'DIQ",
};

export const WHATSAPP_PLACEHOLDER = site.whatsapp === '212600000000';
if (WHATSAPP_PLACEHOLDER) {
  console.warn('\n⚠️  [1.2studio] Numéro WhatsApp fictif dans src/data/site.ts : les messages des clients ne vous arriveront pas.\n');
}

export const tel = `tel:${site.telephone}`;
export const mail = (sujet?: string) => `mailto:${site.email}${sujet ? `?subject=${encodeURIComponent(sujet)}` : ''}`;

export const wa = (texte?: string) =>
  `https://wa.me/${site.whatsapp}${texte ? `?text=${encodeURIComponent(texte)}` : ''}`;

export const liens = (lang: Lang) =>
  lang === 'fr'
    ? { accueil: '/', legal: '/mentions-legales/', travaux: '/travaux/' }
    : { accueil: '/en/', legal: '/en/legal/', travaux: '/en/travaux/' };

// Les formules. `type: 'ponctuel'` = payé une fois ; `type: 'mensuel'` = abonnement.
export type Pack = {
  id: string;
  type: 'ponctuel' | 'mensuel';
  nom: Record<Lang, string>;
  prix: string;
  unite: Record<Lang, string>;
  pour: Record<Lang, string>;
  items: Record<Lang, string[]>;
  vedette?: boolean;
};

export const packs: Pack[] = [
  {
    id: 'shooting',
    type: 'ponctuel',
    nom: { fr: 'Shooting', en: 'Shoot' },
    prix: '1 500',
    unite: { fr: 'DH', en: 'MAD' },
    pour: { fr: 'Pour renouveler vos photos.', en: 'To refresh your photos.' },
    items: {
      fr: ['Une séance photo sur place', '20 photos retouchées', 'Livraison en 5 jours'],
      en: ['One on-location photo shoot', '20 edited photos', 'Delivered in 5 days'],
    },
  },
  {
    id: 'lancement',
    type: 'ponctuel',
    nom: { fr: 'Lancement', en: 'Launch' },
    prix: '4 900',
    unite: { fr: 'DH', en: 'MAD' },
    pour: { fr: 'Pour une ouverture ou une nouvelle saison.', en: 'For an opening or a new season.' },
    items: {
      fr: ['Shooting photo + un reel', 'Site une page avec WhatsApp', 'Un mois de réseaux sociaux'],
      en: ['Photo shoot + one reel', 'One-page website with WhatsApp', 'One month of social media'],
    },
    vedette: true,
  },
  {
    id: 'suivi',
    type: 'mensuel',
    nom: { fr: 'Suivi mensuel', en: 'Monthly' },
    prix: '3 500',
    unite: { fr: 'DH / mois', en: 'MAD / month' },
    pour: { fr: 'Pour rester présent toute l’année.', en: 'To stay visible all year.' },
    items: {
      fr: ['Nouveau contenu chaque semaine', 'Réseaux sociaux gérés de A à Z', 'Publicité Meta + rapport hebdo'],
      en: ['New content every week', 'Social media handled end to end', 'Meta ads + weekly report'],
    },
  },
];

// Avis clients : vides tant qu'il n'y a pas de vrais avis (la section reste cachée).
// Exemple : { nom: 'Sara', etablissement: 'Hôtel X, M’diq', texte: { fr: '…', en: '…' } }
export const avis: { nom: string; etablissement: string; texte: Record<Lang, string> }[] = [];

export const textes = {
  fr: {
    meta: {
      titre: '1.2studio — Photographe & agence marketing à Tetouan',
      description:
        "1.2studio, studio créatif à Tetouan : shooting photo, vidéo, sites web et réseaux sociaux pour hôtels, restaurants et immobilier à Martil, M'diq et Cabo Negro.",
      locale: 'fr_MA',
    },
    skip: 'Aller au contenu',
    son: 'Son du déclencheur',
    nav: {
      accueil: '1.2studio, accueil',
      reserver: 'DEVIS GRATUIT',
      ouvrir: 'Ouvrir le menu',
      fermer: 'Fermer le menu',
      autreLangue: 'EN',
      autreLangueLabel: 'English version',
    },
    menu: [
      ['services', 'Services'],
      ['travaux', 'Travaux'],
      ['methode', 'Méthode'],
      ['studio', 'Studio'],
      ['packs', 'Packs'],
      ['faq', 'FAQ'],
    ] as [string, string][],
    hero: {
      titre: 'Studio de création visuelle et digitale à Tétouan',
      hud: ['ISO 100', '1/250 S', 'ƒ/1.2', '50 MM', '35°34′N 5°22′O · TETOUAN'],
      texte: "Photo, vidéo, sites web et réseaux sociaux pour le tourisme, l'immobilier et toutes les entreprises du Nord qui veulent mieux se montrer.",
      cta: 'Demander un devis gratuit',
      voir: 'Voir les travaux',
      alt: 'Coucher de soleil sur la côte de Cabo Negro',
      tag: 'FR 001 · CABO NEGRO · LUMIÈRE DU SOIR',
    },
    manifeste: {
      label: 'Manifeste',
      parts: [
        'On ne vend pas des photos. On vend ',
        'des réservations',
        ', des visites et des clients en plus. Photo, vidéo, design et mise en ligne : ',
        'une seule équipe, un seul regard.',
      ],
    },
    clients: ['Hôtels', 'Restaurants', 'Immobilier', 'Commerces', 'Cliniques', 'Marques'],
    services: {
      label: '(01) SERVICES',
      titre: 'Tout en interne',
      items: [
        ['Photographie', 'Chambres, terrasses, assiettes, appartements témoins. Lumière naturelle, optique ƒ/1.2, retouche soignée.'],
        ['Film & Reels', 'Visites filmées, reels et contenus courts, montés et sous-titrés pour Instagram et TikTok.'],
        ['Sites web', 'Des sites rapides et élégants, avec réservation ou contact WhatsApp en un geste.'],
        ['Direction sociale', 'Ligne éditoriale, publication et publicité Meta, avec un rapport clair chaque semaine.'],
      ] as [string, string][],
    },
    travaux: {
      label: '(02) TRAVAUX',
      titre: 'Planche contact',
      voir: 'VOIR LE PROJET',
      note: 'Illustrations · portfolio photo en cours de mise en ligne.',
    },
    methode: {
      label: '(03) MÉTHODE',
      titre: "Du brief à l'écran",
      items: [
        ['Brief', 'Quinze minutes sur WhatsApp pour cadrer le besoin.'],
        ['Prise de vue', 'Photo et film sur place, en une journée.'],
        ['Création', 'Retouche, montage et design, validés avec vous.'],
        ['Diffusion', 'Mise en ligne, publicité et rapport chaque semaine.'],
      ] as [string, string][],
    },
    studio: {
      label: '(04) LE STUDIO',
      titre: 'Deux associés',
      texte:
        "1.2studio, ce sont deux associés installés à Tetouan. On fait tout nous-mêmes : la prise de vue, le montage, le design et la diffusion. Pas d'intermédiaire : vous parlez directement à ceux qui tiennent l'appareil.",
      faits: [
        ['BASE', 'Tetouan, nord du Maroc'],
        ['MÉTIERS', 'Photo · film · web · social'],
        ['CLIENTS', 'Tourisme, immobilier et entreprises locales'],
        ['CONTACT', 'Direct, sur WhatsApp'],
      ] as [string, string][],
    },
    avis: { label: '(05) AVIS', titre: 'Ils nous font confiance' },
    packs: {
      label: '(05) PACKS',
      titre: 'Nos formules',
      ponctuel: 'Projet ponctuel · payé une fois',
      mensuel: 'Abonnement · chaque mois',
      badge: 'LE PLUS DEMANDÉ',
      choisir: 'Choisir',
      note: 'Tarifs indicatifs. Devis sur mesure, gratuit, sur WhatsApp.',
    },
    faq: {
      label: '(06) FAQ',
      titre: 'Questions fréquentes',
      items: [
        ['Où vous déplacez-vous ?', "Partout à Tetouan, Martil, M'diq et Cabo Negro. Pour le reste du nord du Maroc, on en parle sur WhatsApp."],
        ['Comment se passe un shooting ?', "Un brief de quinze minutes sur WhatsApp, puis une journée de prise de vue sur place. On s'occupe ensuite de la retouche et du montage, et vous validez avant la mise en ligne."],
        ['En combien de temps je reçois les photos ?', 'Comptez cinq jours après le shooting pour les photos retouchées. Les délais des projets plus larges (site, reels, réseaux) sont fixés ensemble au brief.'],
        ['Faut-il choisir un pack ?', 'Non. Les packs sont un point de départ : on peut composer une offre sur mesure selon votre établissement et votre saison.'],
        ['Vous gérez aussi la publicité ?', 'Oui. La direction sociale comprend la ligne éditoriale, la publication et la publicité Meta (Instagram, Facebook), avec un rapport clair chaque semaine.'],
      ] as [string, string][],
    },
    contact: {
      label: '(07) CONTACT',
      titre: 'On shoote quand',
      lead: 'Le devis est gratuit. Dites-nous ce que vous voulez montrer : réponse sous 24 heures.',
      zones: 'ZONES',
      appel: 'APPEL',
      email: 'E-MAIL',
      service: 'SERVICE',
      serviceVide: 'Je ne sais pas encore',
      nom: 'NOM',
      nomPh: 'Votre nom',
      ets: 'ÉTABLISSEMENT',
      etsPh: "Nom de l'hôtel, du restaurant, de la résidence…",
      type: 'ACTIVITÉ',
      types: ['Hôtel', 'Restaurant / café', 'Beach club', 'Immobilier', 'Autre'],
      pack: 'PACK',
      packVide: 'Je ne sais pas encore',
      packSurMesure: 'Sur mesure',
      msg: 'PROJET',
      msgPh: 'Ex. dix chambres à photographier en mars',
      envoyer: 'Demander mon devis sur WhatsApp',
      info: "Le message s'ouvre dans WhatsApp, prêt à envoyer. Rien n'est enregistré sur ce site.",
      ouvrir: 'Ouvrir WhatsApp →',
      ouMail: 'Envoyer plutôt par e-mail →',
    },
    wa: { fab: 'Écrire sur WhatsApp', msg: 'Salam 1.2studio, je voudrais des infos sur un shooting.' },
    footer: {
      studio: 'STUDIO',
      desc: "Création visuelle et marketing pour le tourisme et l'immobilier, à Tetouan.",
      page: 'PAGE',
      contact: 'CONTACT',
      legal: 'Mentions légales',
    },
    projet: {
      retour: '← Tous les travaux',
      note: 'Illustration · photo du projet à venir.',
      avantApres: 'AVANT / APRÈS',
      avant: 'AVANT',
      apres: 'APRÈS',
      comparer: 'Glisser pour comparer avant et après la retouche',
      similaire: 'Un projet similaire',
      cta: 'Réserver un shooting',
      autres: 'AUTRES PROJETS',
    },
    introuvable: {
      label: 'ERREUR 404 · HORS CHAMP',
      titre: 'Flou',
      texte: "Cette page n'existe pas, ou elle est sortie du cadre.",
      retour: "Retour à l'accueil",
      wa: 'Écrire sur WhatsApp',
    },
  },
  en: {
    meta: {
      titre: '1.2studio — Photographer & marketing agency in Tetouan, Morocco',
      description:
        "1.2studio, a creative studio in Tetouan, Morocco: photo shoots, video, websites and social media for hotels, restaurants and real estate in Martil, M'diq and Cabo Negro.",
      locale: 'en_US',
    },
    skip: 'Skip to content',
    son: 'Shutter sound',
    nav: {
      accueil: '1.2studio, home',
      reserver: 'FREE QUOTE',
      ouvrir: 'Open menu',
      fermer: 'Close menu',
      autreLangue: 'FR',
      autreLangueLabel: 'Version française',
    },
    menu: [
      ['services', 'Services'],
      ['travaux', 'Work'],
      ['methode', 'Process'],
      ['studio', 'Studio'],
      ['packs', 'Packages'],
      ['faq', 'FAQ'],
    ] as [string, string][],
    hero: {
      titre: 'Visual and digital studio in Tetouan, Morocco',
      hud: ['ISO 100', '1/250 S', 'ƒ/1.2', '50 MM', '35°34′N 5°22′W · TETOUAN'],
      texte: 'Photo, video, websites and social media for tourism, real estate and every business in northern Morocco that wants to look its best.',
      cta: 'Get a free quote',
      voir: 'See our work',
      alt: 'Sunset over the Cabo Negro coastline',
      tag: 'FR 001 · CABO NEGRO · EVENING LIGHT',
    },
    manifeste: {
      label: 'Manifesto',
      parts: [
        "We don't sell photos. We sell ",
        'bookings',
        ', viewings and new customers. Photo, video, design and publishing: ',
        'one team, one eye.',
      ],
    },
    clients: ['Hotels', 'Restaurants', 'Real estate', 'Shops', 'Clinics', 'Brands'],
    services: {
      label: '(01) SERVICES',
      titre: 'All in-house',
      items: [
        ['Photography', 'Rooms, terraces, plates, show apartments. Natural light, ƒ/1.2 lens, careful retouching.'],
        ['Film & Reels', 'Video tours, reels and short-form content, edited and subtitled for Instagram and TikTok.'],
        ['Websites', 'Fast, elegant websites with booking or one-tap WhatsApp contact.'],
        ['Social media', 'Content strategy, publishing and Meta ads, with a clear report every week.'],
      ] as [string, string][],
    },
    travaux: {
      label: '(02) WORK',
      titre: 'Contact sheet',
      voir: 'VIEW PROJECT',
      note: 'Illustrations · photo portfolio coming soon.',
    },
    methode: {
      label: '(03) PROCESS',
      titre: 'From brief to screen',
      items: [
        ['Brief', 'Fifteen minutes on WhatsApp to scope what you need.'],
        ['Shoot', 'Photo and film on location, in one day.'],
        ['Create', 'Retouching, editing and design, approved with you.'],
        ['Publish', 'Going live, ads and a report every week.'],
      ] as [string, string][],
    },
    studio: {
      label: '(04) THE STUDIO',
      titre: 'Two partners',
      texte:
        '1.2studio is two partners based in Tetouan. We do everything ourselves: shooting, editing, design and publishing. No middlemen: you talk directly to the people holding the camera.',
      faits: [
        ['BASE', 'Tetouan, northern Morocco'],
        ['CRAFT', 'Photo · film · web · social'],
        ['CLIENTS', 'Tourism, real estate and local businesses'],
        ['CONTACT', 'Direct, on WhatsApp'],
      ] as [string, string][],
    },
    avis: { label: '(05) REVIEWS', titre: 'What clients say' },
    packs: {
      label: '(05) PACKAGES',
      titre: 'Our packages',
      ponctuel: 'One-off project · paid once',
      mensuel: 'Subscription · every month',
      badge: 'MOST POPULAR',
      choisir: 'Choose',
      note: 'Indicative prices. Free custom quote on WhatsApp.',
    },
    faq: {
      label: '(06) FAQ',
      titre: 'Common questions',
      items: [
        ['Where do you work?', "Anywhere in Tetouan, Martil, M'diq and Cabo Negro. For the rest of northern Morocco, let's talk on WhatsApp."],
        ['How does a shoot work?', 'A fifteen-minute brief on WhatsApp, then one day of shooting on location. We then handle retouching and editing, and you approve everything before it goes live.'],
        ['How soon do I get the photos?', 'Allow five days after the shoot for the edited photos. Timelines for larger projects (website, reels, social media) are agreed together at the brief.'],
        ['Do I have to pick a package?', 'No. The packages are a starting point: we can build a custom offer for your property and your season.'],
        ['Do you handle advertising too?', 'Yes. Social media management includes content strategy, publishing and Meta ads (Instagram, Facebook), with a clear report every week.'],
      ] as [string, string][],
    },
    contact: {
      label: '(07) CONTACT',
      titre: 'When do we shoot',
      lead: 'Quotes are free. Tell us what you want to show: we reply within 24 hours.',
      zones: 'AREAS',
      appel: 'CALL',
      email: 'E-MAIL',
      service: 'SERVICE',
      serviceVide: 'Not sure yet',
      nom: 'NAME',
      nomPh: 'Your name',
      ets: 'BUSINESS',
      etsPh: 'Name of the hotel, restaurant, residence…',
      type: 'TYPE',
      types: ['Hotel', 'Restaurant / café', 'Beach club', 'Real estate', 'Other'],
      pack: 'PACKAGE',
      packVide: 'Not sure yet',
      packSurMesure: 'Custom',
      msg: 'PROJECT',
      msgPh: 'E.g. ten rooms to photograph in March',
      envoyer: 'Get my quote on WhatsApp',
      info: 'The message opens in WhatsApp, ready to send. Nothing is stored on this website.',
      ouvrir: 'Open WhatsApp →',
      ouMail: 'Send by e-mail instead →',
    },
    wa: { fab: 'Message us on WhatsApp', msg: "Hello 1.2studio, I'd like some info about a shoot." },
    footer: {
      studio: 'STUDIO',
      desc: 'Visual content and marketing for tourism and real estate, in Tetouan, Morocco.',
      page: 'PAGE',
      contact: 'CONTACT',
      legal: 'Legal notice',
    },
    projet: {
      retour: '← All work',
      note: 'Illustration · project photo coming soon.',
      avantApres: 'BEFORE / AFTER',
      avant: 'BEFORE',
      apres: 'AFTER',
      comparer: 'Drag to compare before and after retouching',
      similaire: 'A similar project',
      cta: 'Book a shoot',
      autres: 'MORE PROJECTS',
    },
    introuvable: {
      label: 'ERROR 404 · OUT OF FRAME',
      titre: 'Blur',
      texte: "This page doesn't exist, or it slipped out of frame.",
      retour: 'Back to home',
      wa: 'Message us on WhatsApp',
    },
  },
};
