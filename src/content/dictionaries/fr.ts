import type { Dictionary } from "../types";

export const fr: Dictionary = {
  name: "Danila Sergejevič Anikin",
  meta: {
    title: "Danila Sergejevič Anikin, développeur full-stack senior à Prague",
    description:
      "Développeur full-stack senior à Prague. Je construis des systèmes à base d'agents LLM, avec plafonds de dépenses, sandboxes et validation humaine, et je les fais tourner sur une infrastructure que j'exploite moi-même.",
  },
  skipLink: "Aller au contenu",
  languageLabel: "Langue",
  role: "Développeur full-stack senior en IA et intégrations à Prague",
  intro: [
    "Je construis des systèmes dans lesquels des agents LLM font un vrai travail, ainsi que ce qui les rend économiques et sûrs à faire tourner : plafonds de dépenses, sandboxes, tests obligatoires et une validation humaine partout où une erreur coûterait cher.",
    "L'essentiel tourne sur un seul mini-PC chez moi, que j'ai installé et que j'exploite moi-même. C'est aussi lui qui vous a servi cette page.",
    "Je travaille chez TAXY comme développeur full-stack senior en IA et intégrations, et chez Cloudinfrastack comme ingénieur logiciel et développeur de solutions d'IA. J'étudie l'informatique appliquée à l'Université d'économie et de commerce de Prague.",
  ],
  trace: {
    title: "Comment cette page vous est parvenue",
    note: "Mesuré à l'instant dans votre navigateur",
    hops: { browser: "Votre navigateur", edge: "Cloudflare", tunnel: "Tunnel", router: "Traefik", app: "Next.js" },
    tunnel: "Sortant uniquement",
    router: "Une dizaine de domaines",
    connect: "Connexion",
    firstByte: "Premier octet",
    download: "Téléchargement",
    transferred: "Transféré",
    reused: "Réutilisée",
  },
  links: {
    email: "E-mail",
    cv: "CV (PDF)",
    copy: "Copier",
    copied: "Copié",
  },
  sections: {
    work: "Projets choisis",
    more: "Autres projets",
    experience: "Expérience",
    education: "Formation",
    tools: "Outils",
    about: "À propos",
    contact: "Contact",
  },
  labels: {
    private: "Privé",
    stack: "Stack",
    present: "aujourd'hui",
    gateLegend: "Les étapes en surbrillance peuvent arrêter l'exécution.",
  },
  featured: {
    perennial: {
      summary: "Une usine logicielle autonome. Un souhait d'une ligne entre, une pull request relue en sort.",
      body: "Chaque tentative est mesurée. La dépense est plafonnée par tentative, par projet et par mois, et quand un plafond est atteint, le travail est mis en attente au lieu de dépasser le budget.",
      flow: {
        caption: "D'un souhait à une pull request.",
        steps: [
          { label: "Souhait", note: "Une ligne qui décrit le changement" },
          { label: "Manager", note: "Rédige la spécification" },
          { label: "Architecte", note: "Découpe la spécification en un graphe de dépendances de tâches" },
          { label: "Workers", note: "Construisent les tâches en parallèle, chacune dans son propre git worktree", many: true },
          { label: "Juge et testeur e2e", note: "Relisent et testent le résultat", gate: true },
          { label: "Pull request", note: "Ouverte seulement si les deux valident" },
        ],
      },
      facts: [
        { term: "Volume", detail: "41 377 tentatives d'agents sur 7 dépôts, 44 $ au total" },
        { term: "Résultat", detail: "77 pull requests ouvertes, 25 fusionnées" },
        { term: "Budget", detail: "Plafonds par tentative, par projet et par mois" },
      ],
    },
    ripieno: {
      summary: "Une plateforme commerciale multi-agents qui transforme le brief d'un projet en dépôt GitHub prêt pour la production.",
      body: "Des équipes d'agents planifient, écrivent, testent et déploient le code. Le client reçoit le code source, les migrations et la configuration dans son propre dépôt privé, avec le coût de l'exécution suivi au centime près.",
      flow: {
        caption: "D'un brief à un dépôt.",
        steps: [
          { label: "Brief", note: "Un entretien guidé transforme une idée brute en spécification" },
          { label: "Retrieval", note: "Contexte limité à l'exécution et à l'organisation, à partir d'embeddings Voyage et d'une recherche HNSW dans pgvector" },
          { label: "Équipes d'agents", note: "Planifient, codent et fusionnent dans des sandboxes isolées, avec un modèle choisi pour chaque rôle", many: true },
          { label: "Contrôles qualité", note: "Les migrations tournent sur un vrai PostgreSQL et chaque test doit passer", gate: true },
          { label: "Livraison", note: "Le code source, les migrations et la configuration arrivent dans le dépôt privé du client" },
        ],
      },
      image: {
        alt: "La page d'accueil de Ripieno avec le titre et les boutons d'inscription.",
        caption: "La page d'accueil publique.",
      },
      facts: [
        { term: "Évaluation", detail: "Harnais d'évaluation, choix du modèle par rôle et contrôle du budget" },
        { term: "Résilience", detail: "Nouvelles tentatives quand un fournisseur d'embeddings atteint sa limite de débit" },
      ],
    },
    mailagent: {
      summary: "Un agent de messagerie pour 15 boîtes mail. Il rédige des réponses, mais ne peut en envoyer aucune sans moi.",
      body: "Le modèle commence chaque message sans aucun outil et n'accède qu'au fil auquel il répond. Les décisions qui comptent sont prises par du code ou par une personne.",
      flow: {
        caption: "Ce qui arrive à un e-mail entrant.",
        steps: [
          { label: "E-mail entrant", note: "Depuis l'une des 15 boîtes surveillées" },
          { label: "Session headless", note: "Une nouvelle session LLM pour ce message, sans outils intégrés" },
          { label: "Serveur MCP restreint", note: "Un jeton qui donne accès à ce seul fil et à la base de connaissances ; les sources citées sont vérifiées" },
          { label: "Règles en code", note: "Le code décide de répondre, d'ignorer ou d'escalader", gate: true },
          { label: "Telegram", note: "J'approuve, je modifie ou je rejette le brouillon", gate: true },
          { label: "Envoyé", note: "Seulement après approbation" },
        ],
      },
      facts: [{ term: "Isolation", detail: "Docker avec un système de fichiers racine en lecture seule et toutes les capabilities retirées" }],
    },
    faktura: {
      summary: "Une facturation conforme aux règles comptables tchèques.",
      body: "Les documents émis sont immuables. Elle gère les séries de numérotation par type de document, les régimes de TVA, les factures d'acompte et les justificatifs fiscaux de paiement reçu, les taux de change de la Banque nationale tchèque, ainsi que des PDF en tchèque et en anglais avec des QR codes de paiement SPAYD et EPC.",
      image: {
        alt: "Tableau de bord de Faktura avec la liste des derniers documents ; les noms des clients et les montants sont floutés.",
        caption: "Le tableau de bord, données clients floutées.",
      },
      facts: [
        { term: "Tests", detail: "261 tests, plus un smoke test dans le navigateur sur une vraie base de données" },
        { term: "Exploitation", detail: "Workers séparés pour les PDF et les tâches, sauvegardes automatiques, rétention et exercices de restauration" },
      ],
    },
    homelab: {
      summary: "L'hébergement de production de mes produits sur un seul mini-PC. Il a remplacé Vercel, Supabase Cloud, Railway et Resend.",
      body: "Il fait tourner Freio, Ripieno, la famille Lokwave, GorillaType, Classio et ce site. Rien n'y écoute sur un port public ; la trace en haut de cette page montre le chemin qu'a suivi votre requête pour l'atteindre.",
      stack: {
        caption: "Ce qui tourne sur cette seule machine. La couche en surbrillance est la seule entrée.",
        layers: [
          { label: "Produits", items: ["Freio", "Ripieno", "Lokwave", "GorillaType", "Classio", "anikin.cz"] },
          { label: "Plateforme", items: ["Dokploy", "Traefik", "Un Supabase par application", "SMTP maison"] },
          { label: "Réseau", items: ["Cloudflare Tunnel", "Aucun port ouvert"], gate: true },
          { label: "Matériel", items: ["Lenovo M920q", "Intel Core i7-9700T", "32 Go de RAM", "1 To NVMe"] },
        ],
      },
      facts: [
        { term: "Échelle", detail: "66 conteneurs pour une dizaine de domaines de production" },
        { term: "Auto-réparation", detail: "Les alertes d'Uptime Kuma et de Prometheus vont à un agent basé sur Claude" },
        { term: "Sauvegardes", detail: "Chiffrées chaque nuit vers Cloudflare R2, avec un exercice de restauration chaque semaine" },
      ],
    },
  },
  index: {
    frem: "Un pipeline du script à la vidéo publiée sur YouTube : un LLM écrit le script, la narration porte des horodatages mot par mot, les images générées sont placées dessus, ffmpeg fait le rendu sur le GPU intégré du serveur et la mise en ligne est planifiée. 277 vidéos et 60 576 vues à ce jour.",
    terminal: "Des terminaux dans le navigateur pour le serveur de la maison : de vrais PTY sur un WebSocket binaire, des sessions tmux qui survivent aux redémarrages et des sessions enregistrées avec recherche plein texte. Passkeys, TOTP et liens de partage en lecture seule qui expirent.",
    outreach: "Gère sans supervision la prospection à froid et les réponses de six marques de commerces locaux, via mon propre serveur mail, avec des plafonds quotidiens stricts et un passage de relais à une personne après quatre réponses. 1 110 e-mails depuis juillet 2026.",
    jarvis: "Un agent vocal mains libres pour Linux, avec des outils MCP pour le shell, le navigateur, le système de fichiers et le bureau. Chaque appel d'outil est classé sûr, à confirmer ou dangereux avant de s'exécuter. Open source.",
    mimic: "Du copy trading. Un seul worker interroge chaque portefeuille suivi une seule fois pour toute la plateforme et répercute les ordres aux abonnés, avec des clés chiffrées et une isolation par utilisateur. Web, Android et iOS.",
    classio: "Un système d'information scolaire pour les écoles tchèques et slovaques : emplois du temps, notes, présences, devoirs et messages. Web, iOS et Android, avec les données hébergées en Tchéquie.",
    freio: "Préparation aux concours d'entrée des universités tchèques : 1 400 tests et 63 600 questions dans sept matières, corrigés côté serveur et couverts par 396 fichiers de tests.",
    lokwave: "Un moteur multi-tenant derrière six produits qui gèrent les fiches Google Business de secteurs tchèques, des dentistes aux salles de sport. L'IA rédige les réponses aux avis et une personne les valide.",
    launchhub: "Le centre de contrôle depuis lequel j'exploite mes produits : une app web, un worker, une CLI et un serveur MCP sur un même noyau partagé, pour qu'une personne, un script et un agent déclenchent exactement la même opération.",
    codescape: "Collez un dépôt GitHub public et son graphe d'imports se déploie depuis le point d'entrée, avec les fichiers pivots et les dépendances circulaires mis en évidence. Réalisé lors d'un hackathon.",
    gorillatype: "Un site de vitesse de frappe avec des modes au temps, aux mots et aux citations, des classements, des tournois et des clans.",
    daylink: "Un assistant vocal Android offline-first, avec des données chiffrées en AES-256-GCM et des jetons d'API conservés dans l'Android Keystore. Mon travail de fin d'études au lycée.",
  },
  experience: {
    taxy: {
      role: "Développeur full-stack senior, IA et intégrations",
      place: "Prague, hybride",
      text: "Développement de bout en bout, de la conception au backend et au frontend jusqu'à la production, avec des agents IA sur tout le cycle, de la conception à la revue de code et aux tests. Intégrations avec des services externes et des API tierces, et support utilisateur dont les retours de production reviennent directement dans le développement.",
    },
    cloudinfrastack: {
      role: "Ingénieur logiciel et développeur de solutions d'IA",
      place: "Prague, hybride",
      text: "Génération de code par IA et IA appliquée pour le secteur de la construction. Infrastructure Kubernetes et AWS, applications Android et administration Linux.",
    },
    outlier: {
      role: "Entraînement d'IA et développement logiciel",
      place: "À distance",
      text: "Entraînement et évaluation de modèles d'IA sur l'exactitude, le raisonnement et la qualité du code.",
    },
    freelance: {
      role: "Développeur logiciel",
      org: "Indépendant",
      place: "Prague, à distance",
      text: "Applications web full-stack pour des clients, du recueil des besoins et de la communication client jusqu'au déploiement.",
    },
    frontend: {
      role: "Développeur frontend, à temps partiel",
      place: "Prague",
      text: "Architecture et fonctionnalités frontend en TypeScript.",
    },
    ddm: {
      role: "Animateur en robotique",
      place: "Prague",
      text: "J'ai enseigné aux enfants les bases de la programmation et de la robotique.",
    },
  },
  education: {
    vse: {
      school: "Université d'économie et de commerce de Prague",
      programme: "Licence en informatique appliquée, Faculté d'informatique et de statistique",
    },
    gchd: {
      school: "Gymnázium Christiana Dopplera",
      programme: "Mathématiques et informatique",
    },
  },
  tools: {
    area: "Domaine",
    tools: "Outils",
    usedIn: "Utilisé dans",
    areas: {
      agents: "Agents et LLM",
      retrieval: "Retrieval",
      web: "Web et backend",
      python: "Python",
      data: "Données et files",
      infra: "Linux et hébergement",
      cloud: "Cloud",
      observability: "Observabilité",
      mobile: "Mobile",
      testing: "Tests",
      media: "Médias",
    },
  },
  about: [
    "Né en Russie, je vis à Prague depuis ma petite enfance. Le russe et le tchèque sont mes langues maternelles ; je travaille aussi en anglais et en allemand.",
  ],
  contact: "J'accepte des missions freelance en ingénierie IA, intégrations, automatisation et DevOps.",
  footer: {
    source: "Code source",
    rendered: ({ date, time, cpu, threads, memory, load }) =>
      `Cette copie a été rendue le ${date} à ${time}, heure de Prague, par un ${cpu} avec ${threads} threads et ${memory} Go de RAM, pour une charge moyenne de ${load}.`,
  },
};
