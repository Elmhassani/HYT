// Catalogue des services. Chaque service a sa propre page : /services/<slug>
// Pour ajouter un service : copiez un bloc, changez le slug (sans espaces ni accents) et les textes.
// "pack" (facultatif) relie le service à un pack de src/data/site.ts (shooting, lancement, suivi).
// Les pages services existent en français uniquement pour l'instant.

export type Service = {
  slug: string;
  titre: string;
  resume: string;          // une ligne, affichée dans le catalogue
  intro: string;           // le paragraphe d'ouverture de la page
  inclus: string[];        // ce que le client reçoit
  pourQui: string[];       // à qui ça sert
  delai: string;           // délai habituel
  pack?: string;           // id d'un pack conseillé
};

export type Categorie = { id: string; titre: string; accroche: string; services: Service[] };

export const categories: Categorie[] = [
  {
    id: 'photo-video',
    titre: 'Photo & vidéo',
    accroche: 'Les images qui donnent envie de réserver, de visiter, de goûter.',
    services: [
      {
        slug: 'photographie-immobiliere',
        titre: 'Photographie immobilière',
        resume: 'Appartements, villas et résidences, lumineux et fidèles.',
        intro: "Une annonce avec de belles photos se visite plus et se négocie mieux. Nous photographions vos biens à la bonne heure, pièce par pièce, avec des perspectives droites et des couleurs justes.",
        inclus: ['Préparation des pièces avec vous', 'Photos intérieures et extérieures', 'Retouche : lumière, verticales, ciel', 'Formats prêts pour Avito, Mubawab et Instagram', 'Livraison en lien de téléchargement'],
        pourQui: ['Promoteurs et résidences', 'Agences immobilières', 'Propriétaires en location saisonnière'],
        delai: 'Shooting en une demi-journée, livraison sous 3 jours',
        pack: 'shooting',
      },
      {
        slug: 'photographie-hoteliere',
        titre: 'Photographie hôtelière',
        resume: 'Chambres, piscine, petit-déjeuner : tout ce qui se réserve.',
        intro: "Sur Booking ou Airbnb, le client choisit sur les photos. Nous mettons en valeur vos chambres, vos espaces communs et l'ambiance de votre lieu, du matin au coucher du soleil.",
        inclus: ['Repérage et liste des plans', 'Chambres, espaces communs, extérieurs', "Photos d'ambiance et de détails", 'Retouche homogène sur toute la série', 'Formats Booking, Airbnb, site et réseaux'],
        pourQui: ['Hôtels et riads', 'Maisons d’hôtes', 'Résidences de vacances'],
        delai: 'Une journée de shooting, livraison sous 5 jours',
        pack: 'lancement',
      },
      {
        slug: 'photographie-culinaire',
        titre: 'Photographie culinaire',
        resume: 'Des plats qui se commandent avant même la carte.',
        intro: "Une assiette bien photographiée remplit la salle et les commandes en ligne. Nous stylisons et photographions vos plats, votre salle et votre équipe pour votre menu, Glovo et Instagram.",
        inclus: ['Stylisme des assiettes avec votre chef', 'Plats, boissons, salle et terrasse', 'Photos pour menu, Glovo et réseaux', 'Retouche et recadrages', 'Livraison sous 3 jours'],
        pourQui: ['Restaurants et cafés', 'Beach clubs', 'Traiteurs et pâtisseries'],
        delai: 'Une demi-journée, livraison sous 3 jours',
        pack: 'shooting',
      },
      {
        slug: 'video-reels',
        titre: 'Vidéo & Reels',
        resume: 'Reels, visites filmées et films courts, montés pour les réseaux.',
        intro: "La vidéo est ce qui se partage. Nous filmons, montons et sous-titrons des reels et des visites qui montrent votre lieu tel qu'on le vit, au format vertical comme horizontal.",
        inclus: ['Écriture du déroulé', 'Tournage sur place', 'Montage, musique libre de droits et sous-titres', 'Formats 9:16 et 16:9', 'Une version courte pour les publicités'],
        pourQui: ['Hôtels, restaurants et beach clubs', 'Promoteurs (visite de résidence)', 'Marques locales'],
        delai: 'Tournage en une journée, livraison sous 5 jours',
        pack: 'lancement',
      },
      {
        slug: 'portraits-equipe',
        titre: "Portraits d'équipe",
        resume: 'Des portraits naturels pour votre site, LinkedIn et la presse.',
        intro: "Vos clients veulent voir qui les accueille. Nous réalisons des portraits cohérents de votre équipe, sur votre lieu de travail, avec une lumière douce et un rendu professionnel.",
        inclus: ['Portraits individuels et de groupe', 'Sur votre lieu ou en extérieur', 'Retouche légère et naturelle', 'Formats site, LinkedIn et presse'],
        pourQui: ['Cliniques et cabinets', 'Agences et bureaux', 'Équipes d’hôtels et restaurants'],
        delai: 'Deux heures sur place, livraison sous 3 jours',
      },
      {
        slug: 'photographie-produits',
        titre: 'Photographie de produits',
        resume: 'Fond neutre ou mise en scène, pour votre boutique et vos réseaux.',
        intro: "Des photos produits nettes et cohérentes rassurent l'acheteur et font vendre en ligne. Fond blanc pour le catalogue, mise en scène pour Instagram.",
        inclus: ['Fond neutre et mises en scène', 'Détourage pour boutique en ligne', 'Retouche couleur fidèle', 'Formats e-commerce et réseaux'],
        pourQui: ['Boutiques et artisans', 'Marques de cosmétiques et de produits locaux', 'Boutiques en ligne'],
        delai: 'Selon le nombre de produits, livraison sous 5 jours',
      },
    ],
  },
  {
    id: 'web',
    titre: 'Sites web',
    accroche: 'Des sites rapides, beaux et faits pour recevoir des demandes.',
    services: [
      {
        slug: 'creation-site-vitrine',
        titre: 'Création de site vitrine',
        resume: 'Votre activité présentée clairement, contact WhatsApp en un geste.',
        intro: "Un site qui charge vite, se lit bien sur téléphone et transforme les visites en appels. Nous écrivons, photographions et construisons votre site de A à Z.",
        inclus: ['Design sur mesure à votre image', 'Version mobile soignée', 'Bouton WhatsApp et appel direct', 'Référencement Google de base', 'Nom de domaine et hébergement', 'Formation pour modifier vos textes'],
        pourQui: ['Restaurants, hôtels, cliniques', 'Artisans et commerces', 'Indépendants'],
        delai: '2 à 3 semaines',
        pack: 'lancement',
      },
      {
        slug: 'landing-page-immobiliere',
        titre: 'Landing page immobilière',
        resume: 'Une page par résidence pour vendre sur plan et récolter des contacts.',
        intro: "Pour lancer une résidence, une page dédiée vaut mieux qu'une brochure. Plans, galerie, emplacement, disponibilités et formulaire : tout pour qu'un acheteur prenne rendez-vous.",
        inclus: ['Page dédiée au projet', 'Galerie photos et vidéo', 'Plans, typologies et carte', 'Formulaire et WhatsApp reliés à vos commerciaux', 'Prête pour la publicité Meta et Google'],
        pourQui: ['Promoteurs', 'Agences de commercialisation'],
        delai: '1 à 2 semaines',
      },
      {
        slug: 'site-reservation',
        titre: 'Site avec réservation',
        resume: 'Réservations directes, sans commission, pour hôtels et maisons d’hôtes.',
        intro: "Chaque réservation directe vous évite une commission. Nous créons un site avec moteur de réservation ou demande de séjour, relié à vos disponibilités.",
        inclus: ['Pages chambres et services', 'Moteur ou formulaire de réservation', 'Galerie et avis clients réels', 'Version français, anglais, espagnol', 'Mise en ligne et formation'],
        pourQui: ['Hôtels et riads', 'Maisons d’hôtes', 'Location saisonnière'],
        delai: '3 à 4 semaines',
      },
      {
        slug: 'site-ecommerce',
        titre: 'Boutique en ligne',
        resume: 'Catalogue, panier, paiement à la livraison ou en ligne.',
        intro: "Vendez partout au Maroc avec une boutique simple à gérer : vos produits, vos commandes, vos clients, au même endroit.",
        inclus: ['Catalogue et fiches produits', 'Panier et commande', 'Paiement à la livraison ou en ligne', 'Gestion des commandes et du stock', 'Photos produits en option'],
        pourQui: ['Marques et boutiques locales', 'Artisans', 'Producteurs'],
        delai: '3 à 5 semaines',
      },
      {
        slug: 'refonte-site',
        titre: 'Refonte de site',
        resume: 'Votre ancien site, plus rapide, plus beau, plus utile.',
        intro: "Un site lent ou daté fait fuir les clients. Nous gardons ce qui fonctionne, refaisons le reste et préservons votre référencement.",
        inclus: ['Audit de l’existant', 'Nouveau design et nouvelles photos', 'Reprise des contenus utiles', 'Redirections pour garder votre référencement', 'Mise en ligne sans coupure'],
        pourQui: ['Toute entreprise avec un site daté'],
        delai: '2 à 4 semaines',
      },
      {
        slug: 'maintenance-hebergement',
        titre: 'Maintenance & hébergement',
        resume: 'Votre site à jour, sauvegardé et rapide, sans souci.',
        intro: "Nous hébergeons et entretenons votre site : mises à jour, sauvegardes, petites modifications et suivi des visites chaque mois.",
        inclus: ['Hébergement rapide', 'Nom de domaine renouvelé', 'Modifications de contenu chaque mois', 'Sauvegardes', 'Rapport de visites'],
        pourQui: ['Clients 1.2studio', 'Sites existants'],
        delai: 'Abonnement mensuel',
      },
    ],
  },
  {
    id: 'marketing',
    titre: 'Marketing & réseaux',
    accroche: 'Être trouvé, être choisi, être recommandé.',
    services: [
      {
        slug: 'community-management',
        titre: 'Community management',
        resume: 'Instagram et Facebook animés chaque semaine, à votre image.',
        intro: "Nous prenons en charge vos réseaux : ligne éditoriale, création des posts et stories, publication et réponses, avec un rapport simple chaque semaine.",
        inclus: ['Ligne éditoriale et calendrier', 'Posts, carrousels et stories', 'Photos et vidéos produites par nous', 'Publication et modération', 'Rapport chaque semaine'],
        pourQui: ['Restaurants, cafés, beach clubs', 'Hôtels', 'Commerces'],
        delai: 'Abonnement mensuel',
        pack: 'suivi',
      },
      {
        slug: 'publicite-meta',
        titre: 'Publicité Facebook & Instagram',
        resume: 'Des campagnes qui ramènent des messages, des appels et des réservations.',
        intro: "Nous créons et pilotons vos publicités Meta : ciblage local, visuels qui arrêtent le défilement, suivi des résultats et ajustements chaque semaine.",
        inclus: ['Stratégie et ciblage', 'Création des visuels et vidéos', 'Mise en place et suivi', 'Optimisation chaque semaine', 'Rapport clair : coût par contact'],
        pourQui: ['Promoteurs immobiliers', 'Hôtels et restaurants', 'Commerces'],
        delai: 'Lancement en une semaine',
        pack: 'suivi',
      },
      {
        slug: 'referencement-google',
        titre: 'Référencement Google (SEO local)',
        resume: 'Apparaître quand on cherche votre métier à Tétouan.',
        intro: "Quand un client cherche « restaurant Martil » ou « appartement Cabo Negro », vous devez être en haut. Nous optimisons votre site et vos contenus pour les recherches locales.",
        inclus: ['Audit des mots-clés locaux', 'Optimisation des pages', 'Contenus et photos optimisés', 'Inscription dans les annuaires utiles', 'Suivi des positions'],
        pourQui: ['Toute entreprise locale avec un site'],
        delai: 'Premiers effets en 1 à 3 mois',
      },
      {
        slug: 'google-business-profile',
        titre: 'Google Maps & fiche Google',
        resume: 'Une fiche Google complète, avec photos pro, qui attire les visites.',
        intro: "Votre fiche Google est souvent la première chose qu'on voit de vous. Nous la créons ou la complétons, avec de vraies photos, les bons horaires et les bonnes catégories.",
        inclus: ['Création ou reprise de la fiche', 'Photos professionnelles', 'Catégories, horaires et services', 'Publications régulières', 'Conseils pour obtenir des avis'],
        pourQui: ['Restaurants, cafés, hôtels', 'Cliniques et commerces'],
        delai: 'Une semaine',
      },
      {
        slug: 'gestion-avis',
        titre: 'Gestion des avis',
        resume: 'Plus d’avis réels, des réponses soignées, une meilleure note.',
        intro: "Les avis décident souvent du choix. Nous mettons en place un système simple pour demander des avis à vos vrais clients et nous rédigeons des réponses professionnelles.",
        inclus: ['QR code et message pour demander un avis', 'Réponses aux avis Google et Booking', 'Suivi de la note', 'Conseils à votre équipe'],
        pourQui: ['Hôtels et restaurants', 'Cliniques et commerces'],
        delai: 'Mise en place en une semaine',
      },
      {
        slug: 'whatsapp-business',
        titre: 'WhatsApp Business',
        resume: 'Catalogue, réponses rapides et messages : vendre là où vos clients sont.',
        intro: "Au Maroc, tout se décide sur WhatsApp. Nous configurons votre WhatsApp Business : catalogue, messages d'accueil, réponses rapides et liens depuis vos réseaux et votre site.",
        inclus: ['Profil et catalogue complets', 'Messages automatiques', 'Réponses rapides et étiquettes', 'Liens et QR codes', 'Formation de votre équipe'],
        pourQui: ['Restaurants et traiteurs', 'Boutiques', 'Agences immobilières'],
        delai: 'Deux jours',
      },
    ],
  },
  {
    id: 'identite-print',
    titre: 'Identité & print',
    accroche: 'Une image cohérente, du logo au roll-up.',
    services: [
      {
        slug: 'logo-identite',
        titre: 'Logo & identité visuelle',
        resume: 'Un logo, des couleurs et des polices qui vous ressemblent.',
        intro: "Nous créons votre identité : logo, couleurs, polices et règles d'usage, pour que tout ce que vous publiez se reconnaisse au premier coup d'œil.",
        inclus: ['Recherche et pistes créatives', 'Logo et ses déclinaisons', 'Couleurs et polices', 'Guide d’utilisation', 'Fichiers pour le web et l’impression'],
        pourQui: ['Nouvelles entreprises', 'Marques qui veulent se moderniser'],
        delai: '2 à 3 semaines',
      },
      {
        slug: 'menus-restaurant',
        titre: 'Menus de restaurant',
        resume: 'Un menu clair et beau, imprimé et en QR code.',
        intro: "Le menu est votre premier vendeur. Nous le concevons lisible, à votre image, avec vos photos, en version imprimée et en version QR code pour le téléphone.",
        inclus: ['Mise en page du menu', 'Photos des plats en option', 'Version imprimée', 'Version QR code et PDF', 'Mises à jour de prix'],
        pourQui: ['Restaurants et cafés', 'Beach clubs et bars à jus'],
        delai: 'Une semaine',
      },
      {
        slug: 'brochure-immobiliere',
        titre: 'Brochure immobilière',
        resume: 'La brochure qui accompagne la vente de votre résidence.',
        intro: "Plans, perspectives, prestations et emplacement : nous réalisons la brochure de votre projet, à imprimer et à envoyer en PDF sur WhatsApp.",
        inclus: ['Mise en page complète', 'Plans et typologies', 'Photos ou perspectives', 'Version impression et version PDF légère'],
        pourQui: ['Promoteurs', 'Agences de commercialisation'],
        delai: '1 à 2 semaines',
      },
      {
        slug: 'flyers-brochures',
        titre: 'Flyers & brochures',
        resume: 'Des supports imprimés qui se lisent en trois secondes.',
        intro: "Pour un événement, une ouverture ou une offre : des flyers et brochures avec un message clair et une mise en page soignée, prêts pour l'imprimeur.",
        inclus: ['Conception et rédaction', 'Formats A5, A4, dépliants', 'Fichiers prêts pour l’impression', 'Version numérique pour les réseaux'],
        pourQui: ['Tous commerces', 'Événements'],
        delai: '3 à 5 jours',
      },
      {
        slug: 'roll-ups-affiches',
        titre: 'Roll-ups & affiches',
        resume: 'Visibles de loin, pour salons, vitrines et événements.',
        intro: "Roll-ups, kakémonos et affiches grand format : nous concevons des visuels lisibles de loin et préparons les fichiers pour l'imprimeur.",
        inclus: ['Conception grand format', 'Adaptation aux formats de l’imprimeur', 'Fichiers haute définition', 'Conseils d’impression'],
        pourQui: ['Salons immobiliers', 'Vitrines et événements'],
        delai: '3 à 5 jours',
      },
      {
        slug: 'cartes-papeterie',
        titre: 'Cartes de visite & papeterie',
        resume: 'Cartes, en-têtes, devis et factures à votre image.',
        intro: "Des cartes de visite, en-têtes, modèles de devis et de factures cohérents avec votre identité, pour paraître sérieux à chaque échange.",
        inclus: ['Cartes de visite recto verso', 'Papier à en-tête', 'Modèles de devis et factures', 'Signature e-mail'],
        pourQui: ['Toute entreprise'],
        delai: '3 jours',
      },
    ],
  },
];

export const tousLesServices = categories.flatMap((c) => c.services.map((s) => ({ ...s, categorie: c })));
