import type { Dictionary } from "../types";

export const cs: Dictionary = {
  name: "Danila Sergejevič Anikin",
  meta: {
    title: "Danila Sergejevič Anikin, senior full-stack vývojář v Praze",
    description:
      "Senior full-stack vývojář v Praze. Stavím systémy s LLM agenty, které mají limity útraty, sandboxy a schválení člověkem, a provozuji je na infrastruktuře, kterou spravuji sám.",
  },
  skipLink: "Přeskočit na obsah",
  languageLabel: "Jazyk",
  role: "Senior full-stack vývojář pro AI a integrace v Praze",
  intro: [
    "Stavím systémy, ve kterých LLM agenti dělají skutečnou práci, a k nim i části, díky kterým je jejich provoz levný a bezpečný: limity útraty, sandboxy, povinné testy a schválení člověkem všude tam, kde by chyba byla drahá.",
    "Většina z toho běží na jednom mini-PC doma, které jsem sám nastavil a sám provozuji. Z něj se vám načetla i tahle stránka.",
    "Pracuji v TAXY jako senior full-stack vývojář pro AI a integrace a v Cloudinfrastacku jako softwarový inženýr a vývojář AI řešení. Studuji aplikovanou informatiku na Vysoké škole ekonomické v Praze.",
  ],
  trace: {
    title: "Jak k vám tahle stránka dorazila",
    note: "Změřeno právě teď ve vašem prohlížeči",
    hops: { browser: "Váš prohlížeč", edge: "Cloudflare", tunnel: "Tunel", router: "Traefik", app: "Next.js" },
    tunnel: "Jen odchozí",
    router: "Zhruba deset domén",
    connect: "Připojení",
    firstByte: "První bajt",
    download: "Stažení",
    transferred: "Přeneseno",
    reused: "Už navázané",
  },
  links: {
    email: "E-mail",
    cv: "Životopis (PDF)",
    copy: "Kopírovat",
    copied: "Zkopírováno",
  },
  sections: {
    work: "Vybrané projekty",
    more: "Další projekty",
    experience: "Praxe",
    education: "Vzdělání",
    tools: "Nástroje",
    about: "O mně",
    contact: "Kontakt",
  },
  labels: {
    private: "Neveřejný",
    stack: "Technologie",
    present: "dosud",
    gateLegend: "Zvýrazněné kroky mohou běh zastavit.",
  },
  featured: {
    perennial: {
      summary: "Autonomní továrna na software. Dovnitř jde jednořádkové přání, ven vychází zrevidovaný pull request.",
      body: "Každý pokus se měří. Útrata má strop na pokus, na projekt i na měsíc, a když se strop naplní, práce se odloží, místo aby přetáhla rozpočet.",
      flow: {
        caption: "Od přání k pull requestu.",
        steps: [
          { label: "Přání", note: "Jeden řádek, který popisuje změnu" },
          { label: "Manažer", note: "Napíše specifikaci" },
          { label: "Architekt", note: "Rozloží specifikaci do grafu závislostí úkolů" },
          { label: "Workery", note: "Staví úkoly paralelně, každý ve vlastním git worktree", many: true },
          { label: "Soudce a e2e tester", note: "Zrevidují a otestují výsledek", gate: true },
          { label: "Pull request", note: "Otevře se, jen když projde u obou" },
        ],
      },
      facts: [
        { term: "Objem", detail: "41 377 pokusů agentů v 7 repozitářích, celkem 44 $" },
        { term: "Výstup", detail: "77 otevřených pull requestů, 25 sloučených" },
        { term: "Rozpočet", detail: "Stropy na pokus, na projekt a na měsíc" },
      ],
    },
    ripieno: {
      summary: "Komerční multi-agentní platforma, která promění zadání projektu v GitHub repozitář připravený do produkce.",
      body: "Týmy agentů plánují, píšou, testují a nasazují kód. Klient dostane zdrojový kód, migrace a konfiguraci ve vlastním soukromém repozitáři a náklady běhu se počítají na cent přesně.",
      flow: {
        caption: "Od zadání k repozitáři.",
        steps: [
          { label: "Zadání", note: "Řízený rozhovor promění hrubý nápad ve specifikaci" },
          { label: "Retrieval", note: "Kontext omezený na daný běh a organizaci, z Voyage embeddingů a HNSW vyhledávání v pgvectoru" },
          { label: "Týmy agentů", note: "Plánují, programují a mergují v izolovaných sandboxech, s modelem zvoleným pro každou roli", many: true },
          { label: "Kontroly kvality", note: "Migrace běží proti skutečnému PostgreSQL a projít musí všechny testy", gate: true },
          { label: "Předání", note: "Zdrojový kód, migrace a konfigurace skončí v klientově soukromém repozitáři" },
        ],
      },
      image: {
        alt: "Úvodní stránka Ripiena s hlavním nadpisem a tlačítky pro registraci.",
        caption: "Veřejná úvodní stránka.",
      },
      facts: [
        { term: "Evaluace", detail: "Evaluační harness, výběr modelu pro každou roli a hlídání rozpočtu" },
        { term: "Odolnost", detail: "Opakované pokusy, když poskytovatel embeddingů narazí na rate limit" },
      ],
    },
    mailagent: {
      summary: "Agent pro 15 e-mailových schránek. Odpovědi navrhuje, ale bez mě žádnou neodešle.",
      body: "Model začíná u každé zprávy úplně bez nástrojů a dosáhne jen na vlákno, na které odpovídá. Rozhodnutí, na kterých záleží, dělá kód nebo člověk.",
      flow: {
        caption: "Co se stane s jedním příchozím e-mailem.",
        steps: [
          { label: "Příchozí e-mail", note: "Z jedné z 15 sledovaných schránek" },
          { label: "Headless relace", note: "Nová LLM relace pro tuto zprávu, bez vestavěných nástrojů" },
          { label: "Omezený MCP server", note: "Token zpřístupní jen toto vlákno a znalostní bázi; citované zdroje se ověřují" },
          { label: "Pravidla v kódu", note: "Kód rozhodne: odpovědět, ignorovat, nebo eskalovat", gate: true },
          { label: "Telegram", note: "Návrh schválím, upravím, nebo zamítnu", gate: true },
          { label: "Odesláno", note: "Až po schválení" },
        ],
      },
      facts: [{ term: "Izolace", detail: "Docker s kořenovým souborovým systémem jen pro čtení a odebranými capabilities" }],
    },
    faktura: {
      summary: "Fakturace podle českých účetních pravidel.",
      body: "Vystavené doklady jsou neměnné. Systém zvládá číselné řady podle typu dokladu, režimy DPH, zálohové faktury a daňové doklady k přijaté platbě, kurzy ČNB a české i anglické PDF s platebními QR kódy SPAYD a EPC.",
      image: {
        alt: "Přehled Faktury se seznamem posledních dokladů; jména klientů a částky jsou rozmazané.",
        caption: "Přehled s rozmazanými daty klientů.",
      },
      facts: [
        { term: "Testy", detail: "261 testů a navíc smoke test v prohlížeči proti skutečné databázi" },
        { term: "Provoz", detail: "Oddělené workery pro PDF a úlohy, automatické zálohy, retence a cvičné obnovy" },
      ],
    },
    homelab: {
      summary: "Produkční hosting mých produktů na jediném mini-PC. Nahradil Vercel, Supabase Cloud, Railway a Resend.",
      body: "Běží na něm Freio, Ripieno, rodina Lokwave, GorillaType, Classio i tento web. Nic na něm neposlouchá na veřejném portu; trasa nahoře na stránce ukazuje cestu, kterou k němu prošel váš požadavek.",
      stack: {
        caption: "Co všechno běží na jednom stroji. Zvýrazněná vrstva je jediná cesta dovnitř.",
        layers: [
          { label: "Produkty", items: ["Freio", "Ripieno", "Lokwave", "GorillaType", "Classio", "anikin.cz"] },
          { label: "Platforma", items: ["Dokploy", "Traefik", "Supabase pro každou aplikaci", "Vlastní SMTP"] },
          { label: "Síť", items: ["Cloudflare Tunnel", "Žádné otevřené porty"], gate: true },
          { label: "Hardware", items: ["Lenovo M920q", "Intel Core i7-9700T", "32 GB RAM", "1 TB NVMe"] },
        ],
      },
      facts: [
        { term: "Rozsah", detail: "66 kontejnerů pro zhruba deset produkčních domén" },
        { term: "Samooprava", detail: "Upozornění z Uptime Kuma a Promethea jdou agentovi postavenému na Claude" },
        { term: "Zálohy", detail: "Každou noc šifrovaně do Cloudflare R2, každý týden cvičná obnova" },
      ],
    },
  },
  index: {
    frem: "Pipeline od scénáře po zveřejněné video na YouTube: scénář napíše LLM, namluvení má časové značky po slovech, vygenerované obrázky se k nim přiřadí, ffmpeg renderuje na integrované GPU serveru a nahrání je naplánované. Zatím 277 videí a 60 576 zhlédnutí.",
    terminal: "Terminály v prohlížeči pro domácí server: skutečná PTY přes binární WebSocket, tmux relace, které přežijí restart, a nahrané relace s fulltextovým vyhledáváním. Passkeys, TOTP a expirující odkazy jen pro čtení.",
    outreach: "Bez dozoru vede cold outreach a odpovědi pro šest značek místních firem přes můj vlastní mailový server, s pevnými denními limity a předáním člověku po čtyřech odpovědích. Od července 2026 odešlo 1 110 e-mailů.",
    jarvis: "Hlasový agent pro Linux ovládaný bez rukou, s MCP nástroji pro shell, prohlížeč, souborový systém a desktop. Každé volání nástroje se před spuštěním zařadí jako bezpečné, k potvrzení, nebo nebezpečné. Open source.",
    mimic: "Copy trading. Jediný worker projde každé sledované portfolio jednou za celou platformu a obchody rozešle sledujícím, se šifrovanými klíči a izolací každého uživatele. Web, Android a iOS.",
    classio: "Školní informační systém pro české a slovenské školy: rozvrhy, známky, docházka, domácí úkoly a zprávy. Web, iOS a Android, data uložená v Česku.",
    freio: "Příprava na přijímací zkoušky na vysoké školy: 1 400 testů a 63 600 otázek v sedmi předmětech, vyhodnocované na serveru a pokryté 396 testovacími soubory.",
    lokwave: "Jeden multi-tenant engine za šesti produkty, které spravují profily Google Business pro české obory, od zubařů po posilovny. Odpovědi na recenze navrhne AI a schválí je člověk.",
    launchhub: "Řídicí panel, ze kterého provozuji své produkty: webová aplikace, worker, CLI a MCP server nad jedním sdíleným jádrem, takže člověk, skript i agent spustí přesně stejnou operaci.",
    codescape: "Vložíte veřejný GitHub repozitář a jeho graf importů se rozvine od vstupního bodu, se zvýrazněnými uzlovými soubory a cyklickými závislostmi. Vzniklo na hackathonu.",
    gorillatype: "Web na rychlost psaní s režimy na čas, na slova a s citáty, se žebříčky, turnaji a klany.",
    daylink: "Offline-first hlasový asistent pro Android se šifrovanými daty (AES-256-GCM) a API tokeny uloženými v Android Keystore. Moje maturitní práce.",
  },
  experience: {
    taxy: {
      role: "Senior full-stack vývojář, AI a integrace",
      place: "Praha, hybridně",
      text: "Vývoj od začátku do konce, od návrhu přes backend a frontend až do produkce, s AI agenty v celém cyklu od návrhu po code review a testy. Integrace s externími službami a API třetích stran a technická podpora uživatelů, ze které se poznatky z produkce vracejí rovnou do vývoje.",
    },
    cloudinfrastack: {
      role: "Softwarový inženýr a vývojář AI řešení",
      place: "Praha, hybridně",
      text: "Generování kódu pomocí AI a aplikovaná AI pro stavebnictví. Infrastruktura na Kubernetes a AWS, aplikace pro Android a správa Linuxu.",
    },
    outlier: {
      role: "AI trénink a vývoj softwaru",
      place: "Na dálku",
      text: "Trénink a hodnocení AI modelů z hlediska správnosti, uvažování a kvality kódu.",
    },
    freelance: {
      role: "Vývojář softwaru",
      org: "Na volné noze",
      place: "Praha, na dálku",
      text: "Full-stack webové aplikace pro klienty, od požadavků a komunikace s klientem až po nasazení.",
    },
    frontend: {
      role: "Frontend vývojář, částečný úvazek",
      place: "Praha",
      text: "Frontendová architektura a funkce v TypeScriptu.",
    },
    ddm: {
      role: "Lektor robotiky",
      place: "Praha",
      text: "Učil jsem děti základy programování a robotiky.",
    },
  },
  education: {
    vse: {
      school: "Vysoká škola ekonomická v Praze",
      programme: "Bc. Aplikovaná informatika, Fakulta informatiky a statistiky",
    },
    gchd: {
      school: "Gymnázium Christiana Dopplera",
      programme: "Matematika a informatika",
    },
  },
  tools: {
    area: "Oblast",
    tools: "Nástroje",
    usedIn: "Použito v",
    areas: {
      agents: "Agenti a LLM",
      retrieval: "Retrieval",
      web: "Web a backend",
      python: "Python",
      data: "Data a fronty",
      infra: "Linux a hosting",
      cloud: "Cloud",
      observability: "Monitoring",
      mobile: "Mobilní aplikace",
      testing: "Testování",
      media: "Média",
    },
  },
  about: [
    "Narodil jsem se v Rusku a od raného dětství žiju v Praze. Ruština a čeština jsou mé rodné jazyky; pracuji i v angličtině a němčině.",
  ],
  contact: "Beru projekty na volné noze v oblasti AI, integrací, automatizace a DevOps.",
  footer: {
    source: "Zdrojový kód",
    rendered: ({ date, time, cpu, threads, memory, load }) =>
      `Tuto kopii stránky vyrenderoval ${date} v ${time} pražského času počítač s procesorem ${cpu}, ${threads} vlákny a ${memory} GB RAM při průměrné zátěži ${load}.`,
  },
};
