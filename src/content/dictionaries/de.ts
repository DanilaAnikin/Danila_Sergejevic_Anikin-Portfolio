import type { Dictionary } from "../types";

export const de: Dictionary = {
  name: "Danila Sergejevič Anikin",
  meta: {
    title: "Danila Sergejevič Anikin, Senior Full-Stack-Entwickler in Prag",
    description:
      "Senior Full-Stack-Entwickler in Prag. Ich baue Systeme mit LLM-Agenten, mit Ausgabenlimits, Sandboxes und menschlicher Freigabe, und betreibe sie auf Infrastruktur, die ich selbst verwalte.",
  },
  skipLink: "Zum Inhalt springen",
  languageLabel: "Sprache",
  role: "Senior Full-Stack-Entwickler für KI und Integrationen in Prag",
  intro: [
    "Ich baue Systeme, in denen LLM-Agenten echte Arbeit erledigen, und dazu die Teile, die ihren Betrieb günstig und sicher machen: Ausgabenlimits, Sandboxes, Pflichttests und eine Freigabe durch einen Menschen überall dort, wo ein Fehler teuer wäre.",
    "Das meiste läuft auf einem einzigen Mini-PC bei mir zu Hause, den ich selbst eingerichtet habe und betreibe. Auch diese Seite kam von dort.",
    "Ich arbeite bei TAXY als Senior Full-Stack-Entwickler für KI und Integrationen und bei Cloudinfrastack als Softwareentwickler und Entwickler von KI-Lösungen. Ich studiere Angewandte Informatik an der Wirtschaftsuniversität Prag.",
  ],
  trace: {
    title: "Wie diese Seite zu Ihnen kam",
    note: "Gerade eben in Ihrem Browser gemessen",
    hops: { browser: "Ihr Browser", edge: "Cloudflare", tunnel: "Tunnel", router: "Traefik", app: "Next.js" },
    tunnel: "Nur ausgehend",
    router: "Etwa zehn Domains",
    connect: "Verbindung",
    firstByte: "Erstes Byte",
    download: "Download",
    transferred: "Übertragen",
    reused: "Wiederverwendet",
  },
  links: {
    email: "E-Mail",
    cv: "Lebenslauf (PDF)",
    copy: "Kopieren",
    copied: "Kopiert",
  },
  sections: {
    work: "Ausgewählte Projekte",
    more: "Weitere Projekte",
    experience: "Berufserfahrung",
    education: "Ausbildung",
    tools: "Werkzeuge",
    about: "Über mich",
    contact: "Kontakt",
  },
  labels: {
    private: "Privat",
    stack: "Stack",
    present: "heute",
    gateLegend: "Hervorgehobene Schritte können den Lauf stoppen.",
  },
  featured: {
    perennial: {
      summary: "Eine autonome Software-Fabrik. Hinein geht ein einzeiliger Wunsch, heraus kommt ein geprüfter Pull Request.",
      body: "Jeder Versuch wird gemessen. Die Ausgaben sind pro Versuch, pro Projekt und pro Monat gedeckelt, und ist ein Limit erreicht, wird die Arbeit geparkt, statt das Budget zu überziehen.",
      flow: {
        caption: "Vom Wunsch zum Pull Request.",
        steps: [
          { label: "Wunsch", note: "Eine Zeile, die die Änderung beschreibt" },
          { label: "Manager", note: "Schreibt die Spezifikation" },
          { label: "Architekt", note: "Zerlegt die Spezifikation in einen Abhängigkeitsgraphen von Aufgaben" },
          { label: "Worker", note: "Bauen die Aufgaben parallel, jede in ihrem eigenen git-Worktree", many: true },
          { label: "Judge und E2E-Tester", note: "Prüfen und testen das Ergebnis", gate: true },
          { label: "Pull Request", note: "Wird nur geöffnet, wenn beide Prüfungen bestanden sind" },
        ],
      },
      facts: [
        { term: "Umfang", detail: "41.377 Agentenversuche in 7 Repositories, insgesamt 44 $" },
        { term: "Ergebnis", detail: "77 Pull Requests geöffnet, 25 gemergt" },
        { term: "Budget", detail: "Limits pro Versuch, pro Projekt und pro Monat" },
      ],
    },
    ripieno: {
      summary: "Eine kommerzielle Multi-Agent-Plattform, die aus einem Projektbriefing ein produktionsreifes GitHub-Repository macht.",
      body: "Agenten-Teams planen, schreiben, testen und deployen den Code. Der Kunde erhält Quellcode, Migrationen und Konfiguration in seinem eigenen privaten Repository, die Kosten des Laufs werden auf den Cent genau erfasst.",
      flow: {
        caption: "Vom Briefing zum Repository.",
        steps: [
          { label: "Briefing", note: "Ein geführtes Interview macht aus einer groben Idee eine Spezifikation" },
          { label: "Retrieval", note: "Kontext begrenzt auf Lauf und Organisation, aus Voyage-Embeddings und pgvector-HNSW-Suche" },
          { label: "Agenten-Teams", note: "Planen, programmieren und mergen in isolierten Sandboxes, mit einem eigenen Modell pro Rolle", many: true },
          { label: "Quality Gates", note: "Migrationen laufen gegen echtes PostgreSQL und jeder Test muss bestehen", gate: true },
          { label: "Auslieferung", note: "Quellcode, Migrationen und Konfiguration landen im privaten Repository des Kunden" },
        ],
      },
      image: {
        alt: "Die Startseite von Ripieno mit Überschrift und Anmeldebuttons.",
        caption: "Die öffentliche Startseite.",
      },
      facts: [
        { term: "Evaluation", detail: "Evaluation-Harness, Modellwahl pro Rolle und Budgetkontrolle" },
        { term: "Robustheit", detail: "Wiederholungen, wenn ein Embedding-Anbieter sein Rate Limit erreicht" },
      ],
    },
    mailagent: {
      summary: "Ein Postfach-Agent für 15 Mailboxen. Er entwirft Antworten, kann aber keine ohne mich senden.",
      body: "Das Modell beginnt jede Nachricht ganz ohne Werkzeuge und erreicht nur den Thread, den es beantwortet. Entscheidungen, auf die es ankommt, trifft Code oder ein Mensch.",
      flow: {
        caption: "Was mit einer eingehenden E-Mail passiert.",
        steps: [
          { label: "Eingehende E-Mail", note: "Aus einem von 15 überwachten Postfächern" },
          { label: "Headless-Session", note: "Eine neue LLM-Session für diese Nachricht, ohne eingebaute Werkzeuge" },
          { label: "Begrenzter MCP-Server", note: "Ein Token gibt nur diesen Thread und die Wissensbasis frei; zitierte Quellen werden geprüft" },
          { label: "Regeln im Code", note: "Code entscheidet: antworten, ignorieren oder eskalieren", gate: true },
          { label: "Telegram", note: "Ich gebe den Entwurf frei, bearbeite oder verwerfe ihn", gate: true },
          { label: "Gesendet", note: "Erst nach der Freigabe" },
        ],
      },
      facts: [{ term: "Isolation", detail: "Docker mit schreibgeschütztem Root-Dateisystem und entzogenen Capabilities" }],
    },
    faktura: {
      summary: "Rechnungsstellung nach tschechischen Buchhaltungsregeln.",
      body: "Ausgestellte Belege sind unveränderlich. Das System verwaltet Nummernkreise pro Belegart, Mehrwertsteuerregelungen, Anzahlungsrechnungen und Steuerbelege zu erhaltenen Zahlungen, Wechselkurse der Tschechischen Nationalbank sowie tschechische und englische PDFs mit SPAYD- und EPC-Zahlungs-QR-Codes.",
      image: {
        alt: "Faktura-Dashboard mit einer Liste der letzten Belege; Kundennamen und Beträge sind unscharf.",
        caption: "Das Dashboard, Kundendaten unkenntlich gemacht.",
      },
      facts: [
        { term: "Tests", detail: "261 Tests plus ein Browser-Smoke-Test gegen eine echte Datenbank" },
        { term: "Betrieb", detail: "Getrennte Worker für PDFs und Jobs, automatische Backups, Aufbewahrung und Wiederherstellungsübungen" },
      ],
    },
    homelab: {
      summary: "Produktions-Hosting für meine Produkte auf einem einzigen Mini-PC. Es hat Vercel, Supabase Cloud, Railway und Resend ersetzt.",
      body: "Darauf laufen Freio, Ripieno, die Lokwave-Familie, GorillaType, Classio und diese Website. Kein Dienst lauscht auf einem öffentlichen Port; der Trace oben auf dieser Seite zeigt den Weg, den Ihre Anfrage dorthin genommen hat.",
      stack: {
        caption: "Was auf dem einen Rechner läuft. Die hervorgehobene Schicht ist der einzige Weg hinein.",
        layers: [
          { label: "Produkte", items: ["Freio", "Ripieno", "Lokwave", "GorillaType", "Classio", "anikin.cz"] },
          { label: "Plattform", items: ["Dokploy", "Traefik", "Supabase pro App", "Eigener SMTP-Server"] },
          { label: "Netzwerk", items: ["Cloudflare Tunnel", "Keine offenen Ports"], gate: true },
          { label: "Hardware", items: ["Lenovo M920q", "Intel Core i7-9700T", "32 GB RAM", "1 TB NVMe"] },
        ],
      },
      facts: [
        { term: "Umfang", detail: "66 Container für etwa zehn Produktionsdomains" },
        { term: "Selbstheilung", detail: "Alarme aus Uptime Kuma und Prometheus gehen an einen Agenten auf Basis von Claude" },
        { term: "Backups", detail: "Jede Nacht verschlüsselt nach Cloudflare R2, jede Woche eine Wiederherstellungsübung" },
      ],
    },
  },
  index: {
    frem: "Eine Pipeline vom Skript bis zum veröffentlichten YouTube-Video: Ein LLM schreibt das Skript, die Sprachausgabe hat Zeitstempel pro Wort, generierte Bilder werden daran ausgerichtet, ffmpeg rendert auf der integrierten GPU des Servers und der Upload wird geplant. Bisher 277 Videos und 60.576 Aufrufe.",
    terminal: "Browser-Terminals für den Heimserver: echte PTYs über einen binären WebSocket, tmux-Sessions, die Neustarts überleben, und aufgezeichnete Sessions mit Volltextsuche. Passkeys, TOTP und ablaufende Nur-Lese-Links.",
    outreach: "Führt Kaltakquise per E-Mail und Antworten für sechs Marken lokaler Unternehmen ohne Aufsicht, über meinen eigenen Mailserver, mit harten Tageslimits und Übergabe an einen Menschen nach vier Antworten. 1.110 E-Mails seit Juli 2026.",
    jarvis: "Ein freihändig bedienbarer Sprachagent für Linux mit MCP-Werkzeugen für Shell, Browser, Dateisystem und Desktop. Jeder Werkzeugaufruf wird vor der Ausführung als sicher, bestätigungspflichtig oder gefährlich eingestuft. Open Source.",
    mimic: "Copy-Trading. Ein einziger Worker fragt jedes beobachtete Portfolio einmal für die ganze Plattform ab und verteilt die Trades an die Follower, mit verschlüsselten Schlüsseln und Isolation pro Nutzer. Web, Android und iOS.",
    classio: "Ein Schulinformationssystem für tschechische und slowakische Schulen: Stundenpläne, Noten, Anwesenheit, Hausaufgaben und Nachrichten. Web, iOS und Android, die Daten liegen in Tschechien.",
    freio: "Vorbereitung auf tschechische Hochschul-Aufnahmeprüfungen: 1.400 Tests und 63.600 Fragen in sieben Fächern, serverseitig ausgewertet und durch 396 Testdateien abgedeckt.",
    lokwave: "Eine mandantenfähige Engine hinter sechs Produkten, die Google-Business-Profile für tschechische Branchen verwalten, von Zahnärzten bis zu Fitnessstudios. Die KI entwirft Antworten auf Bewertungen, ein Mensch gibt sie frei.",
    launchhub: "Die Steuerzentrale, aus der ich meine Produkte betreibe: eine Web-App, ein Worker, eine CLI und ein MCP-Server auf einem gemeinsamen Kern, sodass Mensch, Skript und Agent genau dieselbe Operation auslösen.",
    codescape: "Ein öffentliches GitHub-Repository einfügen, und sein Import-Graph entfaltet sich vom Einstiegspunkt aus, mit hervorgehobenen Knotendateien und zirkulären Abhängigkeiten. Entstanden bei einem Hackathon.",
    gorillatype: "Eine Website für Tippgeschwindigkeit mit Zeit-, Wort- und Zitatmodus, Bestenlisten, Turnieren und Clans.",
    daylink: "Ein Offline-first-Sprachassistent für Android mit AES-256-GCM-verschlüsselten Daten und API-Tokens im Android Keystore. Meine Abschlussarbeit am Gymnasium.",
  },
  experience: {
    taxy: {
      role: "Senior Full-Stack-Entwickler, KI und Integrationen",
      place: "Prag, hybrid",
      text: "Entwicklung von Anfang bis Ende, vom Design über Backend und Frontend bis in die Produktion, mit KI-Agenten im ganzen Zyklus vom Design bis zu Code-Review und Tests. Integrationen mit externen Diensten und Drittanbieter-APIs sowie Nutzersupport, dessen Erkenntnisse aus der Produktion direkt in die Entwicklung zurückfließen.",
    },
    cloudinfrastack: {
      role: "Softwareentwickler und Entwickler von KI-Lösungen",
      place: "Prag, hybrid",
      text: "KI-gestützte Codegenerierung und angewandte KI für die Baubranche. Infrastruktur auf Kubernetes und AWS, Android-Apps und Linux-Administration.",
    },
    outlier: {
      role: "KI-Training und Softwareentwicklung",
      place: "Remote",
      text: "Training und Bewertung von KI-Modellen auf Korrektheit, Schlussfolgern und Codequalität.",
    },
    freelance: {
      role: "Softwareentwickler",
      org: "Freiberuflich",
      place: "Prag, remote",
      text: "Full-Stack-Webanwendungen für Kunden, von den Anforderungen und der Kundenkommunikation bis zum Deployment.",
    },
    frontend: {
      role: "Frontend-Entwickler, Teilzeit",
      place: "Prag",
      text: "Frontend-Architektur und Features in TypeScript.",
    },
    ddm: {
      role: "Robotik-Kursleiter",
      place: "Prag",
      text: "Habe Kindern die Grundlagen von Programmierung und Robotik beigebracht.",
    },
  },
  education: {
    vse: {
      school: "Wirtschaftsuniversität Prag",
      programme: "Bachelor Angewandte Informatik, Fakultät für Informatik und Statistik",
    },
    gchd: {
      school: "Gymnázium Christiana Dopplera",
      programme: "Mathematik und Informatik",
    },
  },
  tools: {
    area: "Bereich",
    tools: "Werkzeuge",
    usedIn: "Eingesetzt in",
    areas: {
      agents: "Agenten und LLMs",
      retrieval: "Retrieval",
      web: "Web und Backend",
      python: "Python",
      data: "Daten und Queues",
      infra: "Linux und Hosting",
      cloud: "Cloud",
      observability: "Observability",
      mobile: "Mobil",
      testing: "Tests",
      media: "Medien",
    },
  },
  about: [
    "In Russland geboren, lebe ich seit früher Kindheit in Prag. Russisch und Tschechisch sind meine Muttersprachen; ich arbeite auch auf Englisch und Deutsch.",
  ],
  contact: "Ich übernehme freiberufliche Projekte in KI-Engineering, Integrationen, Automatisierung und DevOps.",
  footer: {
    source: "Quellcode",
    rendered: ({ date, time, cpu, threads, memory, load }) =>
      `Diese Kopie wurde am ${date} um ${time} Prager Zeit von einem ${cpu} mit ${threads} Threads und ${memory} GB RAM gerendert, bei einer durchschnittlichen Last von ${load}.`,
  },
};
