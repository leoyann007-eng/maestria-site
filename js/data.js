/* MAESTRIA — contenu du site
   Tout le texte vient de la présentation institutionnelle et commerciale (1126).
   Modifier ici, les pages se mettent à jour. */

window.MAESTRIA = {
  /* Réglages ---------------------------------------------------------- */
  // Version officielle : cacao (choix de la cliente). Sur l’adresse ebene--… (branche ebene sur Netlify), l’ancienne version noir et or.
  palette: /^ebene--/.test(location.hostname) ? "ebene" : "cacao", // cacao | nuit | foret | bordeaux | ebene (voir css/styles.css)

  contact: {
    /* Coordonnées provisoires (placeholders) — à remplacer par les vraies */
    telephone: "+225 XX XX XX XX XX",
    email: "contact@maestria.example",
    site: "www.maestria.example",
    adresse: "Rue XX, quartier XX — Abidjan, Côte d’Ivoire"
  },

  /* Photos (Unsplash, licence libre) — à remplacer par des photos des sessions MAESTRIA */
  photo: (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`,

  /* Pôles -------------------------------------------------------------- */
  poles: [
    { id: "0", photo: "1573164574397-dd250bc8a598", nom: "Culture de service", court: "Culture de service",
      texte: "Le socle fondateur : valeurs humaines, posture de service et comportements responsables.",
      intro: "La culture de service est le fondement de toutes les interventions MAESTRIA. Elle invite chacun à considérer le service comme une manière d’être, de travailler et de vivre ensemble." },
    { id: "1", photo: "1573879404555-3f82d0582798", nom: "Expérience client et hospitalité", court: "Expérience client",
      texte: "Concevoir, délivrer et améliorer des expériences client de qualité.",
      intro: "Concevoir et délivrer des expériences cohérentes, attentives et mémorables, à chaque étape du parcours client." },
    { id: "2", photo: "1653566031587-74f7d86a2e71", nom: "Management, leadership et performance collective", court: "Management",
      texte: "Faire progresser les équipes et atteindre les résultats avec exigence et humanité.",
      intro: "Aider les managers à conjuguer clarté, exigence, responsabilisation et considération humaine." },
    { id: "3", photo: "1631131431211-4f768d89087d", nom: "Développement humain et professionnalisme", court: "Développement humain",
      texte: "Renforcer la posture, les compétences relationnelles et le potentiel des personnes.",
      intro: "Renforcer les attitudes, les comportements et les compétences relationnelles qui permettent d’exercer avec confiance, responsabilité et professionnalisme." },
    { id: "4", photo: "1758519288905-38b7b00c1023", nom: "Développement commercial et performance des services", court: "Commercial",
      texte: "Développer les ventes, les relations commerciales et la performance des activités de service.",
      intro: "Structurer la démarche commerciale et relier qualité de service, relation client et résultats." }
  ],

  /* Pédagogie et évaluation communes à la plupart des formations -------- */
  pedagogieCommune: [
    "Apports ciblés et échanges guidés",
    "Études de cas et mises en situation",
    "Exercices pratiques et plan d’action individuel ou collectif"
  ],
  evaluationCommune: [
    "Évaluation initiale et finale des acquis",
    "Observation d’une mise en situation",
    "Formalisation d’un engagement ou plan d’action"
  ],

  /* Formations --------------------------------------------------------- */
  formations: [
    { code: "0.1", pole: "0", titre: "Parcours Culture de service pour les individus",
      citation: "L’art de servir commence par la manière d’être.",
      public: "Professionnels, jeunes, entrepreneurs, personnes en recherche de développement personnel et relationnel.",
      finalite: "Permettre à chaque participant de comprendre la culture de service et de traduire les valeurs humaines en comportements quotidiens.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre la culture de service : définition, enjeux et idées reçues.",
        "Les valeurs qui fondent le service : respect, intégrité, écoute, empathie, humilité et responsabilité.",
        "La posture personnelle : attitude, fiabilité, ponctualité, engagement et sens du travail bien fait.",
        "La communication et la considération : écouter, s’exprimer avec respect, coopérer et tenir compte des autres.",
        "Faire du service une pratique quotidienne : situations concrètes, engagements et plan de progrès."
      ],
      pedagogie: ["Réflexion guidée et autoévaluation", "Études de situations de la vie professionnelle et quotidienne", "Jeux de rôle et exercices de communication", "Élaboration d’un engagement personnel"],
      evaluation: ["Autoévaluation initiale et finale", "Mise en situation observée", "Plan d’action personnel"] },

    { code: "0.2", pole: "0", titre: "Parcours Culture de service pour les organisations",
      citation: "Faire du service une culture partagée, pas seulement une consigne.",
      public: "Dirigeants, managers, équipes et organisations publiques ou privées.",
      finalite: "Aider l’organisation à comprendre la culture de service et à définir les comportements collectifs qui la rendent visible dans les pratiques.",
      duree: "2 jours", heures: "12 à 14 h",
      contenu: [
        "Comprendre la culture de service organisationnelle : vision, valeurs, pratiques et expérience vécue.",
        "Traduire les valeurs en comportements observables et attendus.",
        "Comprendre la chaîne de service : rôle de chaque fonction et qualité de la coopération interne.",
        "Faire vivre la culture dans les situations réelles : client, usager, collègue, partenaire et fournisseur.",
        "Ancrer la culture dans la durée : exemplarité managériale, rituels, standards et suivi."
      ],
      pedagogie: ["Études de cas organisationnels", "Ateliers collectifs et diagnostic de pratiques", "Simulations de situations transversales", "Construction de standards comportementaux et d’un plan collectif"],
      evaluation: ["Évaluation des connaissances", "Évaluation pratique de situations", "Plan d’action collectif et modalités de suivi"],
      note: "Une session de formation sensibilise et outille les équipes, mais ne suffit pas à elle seule à transformer la culture d’une organisation. L’exemplarité des dirigeants, les pratiques managériales, les systèmes et le suivi sont déterminants." },

    { code: "1.1", pole: "1", titre: "L’Hospitalité d’excellence",
      citation: "L’art de recevoir, l’intelligence de servir.",
      public: "Professionnels de l’hôtellerie, restauration, tourisme, accueil, événementiel et métiers en contact avec le public.",
      finalite: "Développer une posture d’accueil professionnelle, attentive et personnalisée, capable de créer une première impression positive et durable.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre l’hospitalité et ses enjeux dans l’expérience globale.",
        "Maîtriser les fondamentaux de l’accueil : disponibilité, présentation, langage et prise en charge.",
        "Personnaliser l’expérience selon les besoins et les profils des clients.",
        "Gérer les attentes, les imprévus et les situations délicates avec tact.",
        "Faire de l’hospitalité une signature professionnelle cohérente à chaque point de contact."
      ] },

    { code: "1.2", pole: "1", titre: "Concevoir une expérience client mémorable",
      citation: "Ne pas seulement servir le client, mais penser son expérience.",
      public: "Managers, responsables qualité, équipes commerciales, opérationnelles et expérience client.",
      finalite: "Savoir analyser un parcours client et concevoir des améliorations concrètes qui rendent l’expérience plus fluide, cohérente et différenciante.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les fondamentaux de l’expérience client et ses dimensions.",
        "Cartographier le parcours client et identifier les moments clés.",
        "Repérer les irritants, ruptures et opportunités d’amélioration.",
        "Concevoir une expérience cohérente, personnalisée et différenciante.",
        "Définir des indicateurs simples pour suivre et améliorer l’expérience."
      ] },

    { code: "1.3", pole: "1", titre: "Transformer les réclamations en opportunités de fidélisation",
      citation: "Une réclamation bien traitée peut restaurer la confiance.",
      public: "Personnel en contact client, réception, restauration, service après-vente, managers et responsables qualité.",
      finalite: "Traiter les réclamations avec méthode, professionnalisme et empathie, tout en transformant les enseignements en améliorations.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les attentes et les mécanismes d’une réclamation.",
        "Accueillir une insatisfaction sans jugement et écouter activement.",
        "Analyser les faits, proposer une réponse adaptée et expliquer la solution.",
        "Gérer les émotions, les tensions et les situations difficiles.",
        "Assurer le suivi, restaurer la confiance et tirer des enseignements des réclamations."
      ] },

    { code: "1.4", pole: "1", titre: "L’Excellence du service en action",
      citation: "Les standards donnent le cadre. Les comportements font la différence.",
      public: "Équipes opérationnelles, superviseurs, chefs de service et managers de proximité.",
      finalite: "Renforcer la qualité d’exécution du service, la maîtrise des étapes opérationnelles et la constance des pratiques.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les exigences de qualité et les attentes du client.",
        "Maîtriser les étapes clés de la délivrance du service.",
        "Prévenir les erreurs, oublis et ruptures de prise en charge.",
        "Assurer la qualité et la régularité des prestations.",
        "Analyser les écarts et améliorer les pratiques au quotidien."
      ] },

    { code: "1.5", pole: "1", titre: "Fidéliser par la qualité de l’expérience client",
      citation: "La fidélité se construit à chaque interaction.",
      public: "Responsables commerciaux, relation client, équipes opérationnelles et managers.",
      finalite: "Comprendre les leviers de fidélisation et mettre en place des pratiques relationnelles qui favorisent la rétention et la recommandation.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les mécanismes de satisfaction, confiance et fidélité.",
        "Identifier les moments de vérité qui influencent la relation.",
        "Entretenir la relation après la prestation et personnaliser les attentions.",
        "Concevoir des actions de fidélisation pertinentes et réalistes.",
        "Mesurer la fidélité, analyser les retours et améliorer les pratiques."
      ] },

    { code: "2.1", pole: "2", titre: "Manager autrement",
      citation: "Allier exigence, responsabilité et respect humain.",
      public: "Managers, chefs de service, superviseurs et responsables d’équipe.",
      finalite: "Renforcer la posture managériale et les pratiques essentielles pour organiser le travail, prendre des décisions et mobiliser les collaborateurs.",
      duree: "2 jours", heures: "12 à 14 h",
      contenu: [
        "Clarifier le rôle, les responsabilités et les limites du manager.",
        "Développer une posture juste : exemplarité, équité, écoute et exigence.",
        "Organiser le travail, fixer les priorités et répartir les responsabilités.",
        "Décider, gérer les difficultés et recadrer avec professionnalisme.",
        "Installer un cadre de travail responsabilisant et respectueux."
      ] },

    { code: "2.2", pole: "2", titre: "Devenir un manager qui fait grandir ses équipes",
      citation: "Le rôle du manager ne s’arrête pas aux résultats : il développe les personnes.",
      public: "Managers et responsables d’équipe.",
      finalite: "Développer la capacité du manager à accompagner la progression, l’autonomie et l’engagement des collaborateurs.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les besoins de progression et les leviers de motivation.",
        "Identifier les forces, compétences et axes de développement.",
        "Déléguer avec clarté et accompagner sans faire à la place.",
        "Donner un feedback utile et conduire des échanges de progrès.",
        "Construire des objectifs de développement et suivre les progrès."
      ] },

    { code: "2.3", pole: "2", titre: "Communiquer efficacement pour mieux travailler ensemble",
      citation: "Mieux se comprendre pour mieux agir ensemble.",
      public: "Managers, collaborateurs, équipes transversales et fonctions support.",
      finalite: "Améliorer la qualité des échanges professionnels, la circulation de l’information et la prévention des malentendus.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les enjeux de la communication au travail.",
        "Exprimer une demande et transmettre une information avec clarté.",
        "Écouter activement, questionner et reformuler.",
        "Exprimer un désaccord et traiter une tension avec respect.",
        "Fluidifier la communication entre services et sécuriser les transmissions."
      ] },

    { code: "2.4", pole: "2", titre: "Mobiliser une équipe autour d’un objectif commun",
      citation: "Transformer les efforts individuels en réussite collective.",
      public: "Managers, chefs de projet et responsables d’équipe.",
      finalite: "Créer les conditions d’une mobilisation collective autour d’objectifs partagés.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Donner du sens et formuler une direction commune.",
        "Clarifier les rôles, contributions et responsabilités.",
        "Développer la confiance, la coopération et la solidarité professionnelle.",
        "Mobiliser l’équipe face aux difficultés et aux changements.",
        "Installer des rituels et habitudes de réussite collective."
      ] },

    { code: "2.5", pole: "2", titre: "Piloter la performance sans perdre l’humain",
      citation: "Atteindre les résultats en donnant aux personnes les moyens de réussir.",
      public: "Dirigeants, managers, responsables opérationnels et chefs de service.",
      finalite: "Piloter l’activité à partir d’objectifs et d’indicateurs utiles, tout en soutenant l’engagement et la progression des équipes.",
      duree: "2 jours", heures: "12 à 14 h",
      contenu: [
        "Comprendre la performance : résultats, qualité, délais, coûts et expérience humaine.",
        "Définir des objectifs clairs et des indicateurs pertinents.",
        "Organiser le suivi et animer les points de performance.",
        "Analyser les écarts et décider d’actions correctives.",
        "Concilier résultats, développement des compétences et qualité de vie au travail."
      ] },

    { code: "3.1", pole: "3", titre: "Le Passeport du professionnel",
      citation: "Devenir un professionnel que l’on respecte, auquel on fait confiance et sur lequel on peut compter.",
      public: "Jeunes diplômés, nouveaux salariés, collaborateurs et personnes en insertion ou reconversion.",
      finalite: "Acquérir les repères essentiels du comportement professionnel et renforcer sa crédibilité au travail.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les codes et exigences du monde professionnel.",
        "Soigner son image, sa présentation et sa communication.",
        "Développer ponctualité, fiabilité, discrétion et sens des responsabilités.",
        "Adopter les bons comportements dans les relations et les situations quotidiennes.",
        "Construire son identité professionnelle et un plan de progression."
      ] },

    { code: "3.2", pole: "3", titre: "Les valeurs qui nous élèvent",
      citation: "Ce que nous sommes se révèle dans ce que nous faisons.",
      public: "Individus, équipes, associations et organisations souhaitant renforcer les valeurs communes.",
      finalite: "Identifier ses valeurs et apprendre à les traduire en décisions et comportements cohérents.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre la place des valeurs dans les choix et les comportements.",
        "Identifier ses valeurs fondamentales et leurs manifestations.",
        "Reconnaître les dilemmes et les contradictions du quotidien.",
        "Traduire les valeurs en actes, décisions et relations.",
        "Définir des engagements concrets de cohérence personnelle et collective."
      ] },

    { code: "3.3", pole: "3", titre: "Révéler et développer son potentiel",
      citation: "Découvrir ses ressources pour aller plus loin.",
      public: "Jeunes, professionnels, entrepreneurs et personnes en évolution.",
      finalite: "Développer la connaissance de soi, identifier ses ressources et construire une démarche de progression.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Identifier ses forces, motivations et aspirations.",
        "Repérer les freins personnels et les habitudes limitantes.",
        "Développer un état d’esprit d’apprentissage et de progression.",
        "Transformer ses ressources en actions et en objectifs.",
        "Élaborer un plan de développement personnel ou professionnel."
      ] },

    { code: "3.4", pole: "3", titre: "Intelligence émotionnelle et maîtrise de soi",
      citation: "Comprendre ses émotions pour mieux choisir ses réactions.",
      public: "Managers, collaborateurs, professionnels en relation et équipes exposées à la pression.",
      finalite: "Mieux reconnaître les émotions et réguler ses réactions dans les situations professionnelles et relationnelles.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les émotions et leur fonction.",
        "Identifier ses déclencheurs et ses réactions habituelles.",
        "Utiliser des techniques simples de régulation et de recul.",
        "Faire face à la pression, à la frustration et aux tensions.",
        "Adopter une posture émotionnelle plus stable et constructive."
      ] },

    { code: "3.5", pole: "3", titre: "Les clés des relations humaines",
      citation: "Mieux comprendre l’autre pour mieux vivre et travailler ensemble.",
      public: "Tout public, équipes, managers, associations et communautés.",
      finalite: "Développer des relations fondées sur le respect, la confiance, la compréhension mutuelle et la coopération.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les différences de perception et de fonctionnement.",
        "Développer l’écoute, le respect et la considération.",
        "Construire la confiance et prévenir les incompréhensions.",
        "Aborder les tensions et désaccords de manière constructive.",
        "Contribuer à un environnement relationnel positif."
      ] },

    { code: "4.1", pole: "4", titre: "Vendre sans forcer",
      citation: "Comprendre le client avant de chercher à le convaincre.",
      public: "Commerciaux, conseillers, entrepreneurs et professionnels en contact avec des clients.",
      finalite: "Maîtriser une démarche de vente-conseil centrée sur la compréhension du besoin et la création de valeur.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les attentes et les motivations d’achat.",
        "Préparer l’entretien et créer une relation de confiance.",
        "Découvrir les besoins par le questionnement et l’écoute.",
        "Présenter une solution adaptée et traiter les objections.",
        "Conclure avec justesse et convenir des prochaines étapes."
      ] },

    { code: "4.2", pole: "4", titre: "Prospecter avec méthode et efficacité",
      citation: "La croissance commence par une démarche commerciale organisée.",
      public: "Commerciaux, entrepreneurs, responsables de développement et équipes de vente.",
      finalite: "Structurer la prospection pour identifier, contacter, qualifier et suivre les prospects.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Définir les cibles et prioriser les opportunités.",
        "Préparer un plan de prospection et ses outils.",
        "Prendre contact et obtenir un échange qualifié.",
        "Qualifier le potentiel et renseigner les informations utiles.",
        "Organiser les relances et mesurer l’activité de prospection."
      ] },

    { code: "4.3", pole: "4", titre: "Maîtriser l’art de la négociation commerciale",
      citation: "Trouver un accord juste sans perdre de vue ses objectifs.",
      public: "Commerciaux, acheteurs, dirigeants et responsables de comptes.",
      finalite: "Préparer et conduire une négociation en protégeant la valeur de l’offre et la qualité de la relation.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Comprendre les enjeux, marges de manœuvre et objectifs.",
        "Préparer sa stratégie et ses arguments.",
        "Conduire l’échange, questionner et écouter les intérêts.",
        "Défendre la valeur et traiter les demandes de concession.",
        "Conclure, formaliser et sécuriser l’accord."
      ] },

    { code: "4.4", pole: "4", titre: "Fidéliser ses clients et développer son portefeuille",
      citation: "Un client satisfait est une relation à cultiver, pas une vente à oublier.",
      public: "Commerciaux, responsables de portefeuille, entrepreneurs et équipes relation client.",
      finalite: "Développer la valeur des relations existantes par le suivi, la fidélisation et la recommandation.",
      duree: "1 journée", heures: "6 à 7 h",
      contenu: [
        "Segmenter et analyser son portefeuille clients.",
        "Organiser un suivi régulier et personnalisé.",
        "Détecter les besoins complémentaires et opportunités de développement.",
        "Prévenir l’attrition et renforcer la fidélité.",
        "Développer la recommandation et piloter les résultats du portefeuille."
      ] },

    { code: "4.5", pole: "4", titre: "Transformer la qualité de service en performance commerciale",
      citation: "La qualité du service peut devenir un véritable moteur de croissance.",
      public: "Dirigeants, managers, commerciaux et équipes opérationnelles.",
      finalite: "Relier les comportements de service aux opportunités commerciales, à la fidélité et à la performance globale.",
      duree: "2 jours", heures: "12 à 14 h",
      contenu: [
        "Comprendre le lien entre qualité de service, satisfaction, fidélité et revenus.",
        "Identifier les moments de contact porteurs d’opportunités commerciales.",
        "Proposer des ventes complémentaires avec pertinence et sans pression.",
        "Mobiliser les équipes autour d’une responsabilité commerciale partagée.",
        "Suivre des indicateurs reliant qualité de service et performance commerciale."
      ] }
  ]
};
