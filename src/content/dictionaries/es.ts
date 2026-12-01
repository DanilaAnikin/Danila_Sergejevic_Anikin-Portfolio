import type { Dictionary } from "../types";

export const es: Dictionary = {
  name: "Danila Sergejevič Anikin",
  meta: {
    title: "Danila Sergejevič Anikin, desarrollador full-stack sénior en Praga",
    description:
      "Desarrollador full-stack sénior en Praga. Construyo sistemas con agentes LLM, con límites de gasto, sandboxes y aprobación humana, y los ejecuto en una infraestructura que opero yo mismo.",
  },
  skipLink: "Saltar al contenido",
  languageLabel: "Idioma",
  role: "Desarrollador full-stack sénior de IA e integraciones en Praga",
  intro: [
    "Construyo sistemas en los que agentes LLM hacen trabajo real, junto con las piezas que hacen que ejecutarlos sea barato y seguro: límites de gasto, sandboxes, pruebas obligatorias y una aprobación humana allí donde un error saldría caro.",
    "Casi todo funciona en un único mini-PC en casa que configuré y opero yo mismo. Esta página también te la ha servido él.",
    "Trabajo en TAXY como desarrollador full-stack sénior de IA e integraciones, y en Cloudinfrastack como ingeniero de software y desarrollador de soluciones de IA. Estudio Informática Aplicada en la Universidad de Economía y Negocios de Praga.",
  ],
  trace: {
    title: "Cómo te llegó esta página",
    note: "Medido ahora mismo en tu navegador",
    hops: { browser: "Tu navegador", edge: "Cloudflare", tunnel: "Túnel", router: "Traefik", app: "Next.js" },
    tunnel: "Solo saliente",
    router: "Unos diez dominios",
    connect: "Conexión",
    firstByte: "Primer byte",
    download: "Descarga",
    transferred: "Transferido",
    reused: "Reutilizada",
  },
  links: {
    email: "Correo",
    cv: "CV (PDF)",
    copy: "Copiar",
    copied: "Copiado",
  },
  sections: {
    work: "Proyectos destacados",
    more: "Otros proyectos",
    experience: "Experiencia",
    education: "Formación",
    tools: "Herramientas",
    about: "Sobre mí",
    contact: "Contacto",
  },
  labels: {
    private: "Privado",
    stack: "Stack",
    present: "actualidad",
    gateLegend: "Los pasos resaltados pueden detener la ejecución.",
  },
  featured: {
    perennial: {
      summary: "Una fábrica de software autónoma. Entra un deseo de una línea y sale una pull request revisada.",
      body: "Cada intento se mide. El gasto tiene un tope por intento, por proyecto y por mes, y cuando se alcanza un tope el trabajo queda aparcado en lugar de pasarse del presupuesto.",
      flow: {
        caption: "De un deseo a una pull request.",
        steps: [
          { label: "Deseo", note: "Una línea que describe el cambio" },
          { label: "Gestor", note: "Escribe la especificación" },
          { label: "Arquitecto", note: "Divide la especificación en un grafo de dependencias de tareas" },
          { label: "Workers", note: "Construyen las tareas en paralelo, cada una en su propio git worktree", many: true },
          { label: "Juez y tester e2e", note: "Revisan y prueban el resultado", gate: true },
          { label: "Pull request", note: "Solo se abre cuando ambos lo aprueban" },
        ],
      },
      facts: [
        { term: "Volumen", detail: "41.377 intentos de agentes en 7 repositorios, 44 $ en total" },
        { term: "Resultado", detail: "77 pull requests abiertas, 25 fusionadas" },
        { term: "Presupuesto", detail: "Topes por intento, por proyecto y por mes" },
      ],
    },
    ripieno: {
      summary: "Una plataforma comercial multiagente que convierte el brief de un proyecto en un repositorio de GitHub listo para producción.",
      body: "Equipos de agentes planifican, escriben, prueban y despliegan el código. El cliente recibe el código fuente, las migraciones y la configuración en su propio repositorio privado, con el coste de la ejecución medido al céntimo.",
      flow: {
        caption: "De un brief a un repositorio.",
        steps: [
          { label: "Brief", note: "Una entrevista guiada convierte una idea en bruto en una especificación" },
          { label: "Retrieval", note: "Contexto limitado a la ejecución y la organización, con embeddings de Voyage y búsqueda HNSW en pgvector" },
          { label: "Equipos de agentes", note: "Planifican, programan y fusionan en sandboxes aislados, con un modelo elegido para cada rol", many: true },
          { label: "Controles de calidad", note: "Las migraciones se ejecutan contra PostgreSQL real y todas las pruebas deben pasar", gate: true },
          { label: "Entrega", note: "El código, las migraciones y la configuración llegan al repositorio privado del cliente" },
        ],
      },
      image: {
        alt: "La página de inicio de Ripieno con el titular y los botones de registro.",
        caption: "La página de inicio pública.",
      },
      facts: [
        { term: "Evaluación", detail: "Arnés de evaluación, selección de modelo por rol y control de presupuesto" },
        { term: "Resiliencia", detail: "Reintentos cuando un proveedor de embeddings alcanza su límite de peticiones" },
      ],
    },
    mailagent: {
      summary: "Un agente de correo para 15 buzones. Redacta respuestas, pero no puede enviar ninguna sin mí.",
      body: "El modelo empieza cada mensaje sin ninguna herramienta y solo puede acceder al hilo que está respondiendo. Las decisiones importantes las toma el código o una persona.",
      flow: {
        caption: "Lo que pasa con un correo entrante.",
        steps: [
          { label: "Correo entrante", note: "De uno de los 15 buzones vigilados" },
          { label: "Sesión headless", note: "Una sesión LLM nueva para este mensaje, sin herramientas integradas" },
          { label: "Servidor MCP acotado", note: "Un token que da acceso solo a este hilo y a la base de conocimiento; se verifican las fuentes citadas" },
          { label: "Reglas en código", note: "El código decide si responder, ignorar o escalar", gate: true },
          { label: "Telegram", note: "Apruebo, edito o rechazo el borrador", gate: true },
          { label: "Enviado", note: "Solo después de la aprobación" },
        ],
      },
      facts: [{ term: "Aislamiento", detail: "Docker con el sistema de archivos raíz de solo lectura y todas las capabilities eliminadas" }],
    },
    faktura: {
      summary: "Facturación que sigue las normas contables checas.",
      body: "Los documentos emitidos son inmutables. Gestiona series de numeración por tipo de documento, regímenes de IVA, facturas de anticipo y justificantes fiscales de pagos recibidos, tipos de cambio del Banco Nacional Checo y PDF en checo e inglés con códigos QR de pago SPAYD y EPC.",
      image: {
        alt: "Panel de Faktura con una lista de los últimos documentos; los nombres de los clientes y los importes están difuminados.",
        caption: "El panel, con los datos de clientes difuminados.",
      },
      facts: [
        { term: "Pruebas", detail: "261 pruebas, más una prueba de humo en el navegador contra una base de datos real" },
        { term: "Operación", detail: "Workers separados para PDF y tareas, copias de seguridad automáticas, retención y simulacros de restauración" },
      ],
    },
    homelab: {
      summary: "Hosting de producción para mis productos en un único mini-PC. Sustituyó a Vercel, Supabase Cloud, Railway y Resend.",
      body: "En él funcionan Freio, Ripieno, la familia Lokwave, GorillaType, Classio y esta web. Nada en él escucha en un puerto público; la traza de arriba muestra el camino que siguió tu petición hasta él.",
      stack: {
        caption: "Lo que funciona en esa única máquina. La capa resaltada es la única entrada.",
        layers: [
          { label: "Productos", items: ["Freio", "Ripieno", "Lokwave", "GorillaType", "Classio", "anikin.cz"] },
          { label: "Plataforma", items: ["Dokploy", "Traefik", "Supabase por aplicación", "SMTP propio"] },
          { label: "Red", items: ["Cloudflare Tunnel", "Ningún puerto abierto"], gate: true },
          { label: "Hardware", items: ["Lenovo M920q", "Intel Core i7-9700T", "32 GB de RAM", "1 TB NVMe"] },
        ],
      },
      facts: [
        { term: "Escala", detail: "66 contenedores para unos diez dominios de producción" },
        { term: "Autorreparación", detail: "Las alertas de Uptime Kuma y Prometheus van a un agente basado en Claude" },
        { term: "Copias", detail: "Cifradas cada noche en Cloudflare R2, con un simulacro de restauración cada semana" },
      ],
    },
  },
  index: {
    frem: "Un pipeline desde el guion hasta el vídeo publicado en YouTube: un LLM escribe el guion, la narración lleva marcas de tiempo por palabra, las imágenes generadas se colocan según ellas, ffmpeg renderiza en la GPU integrada del servidor y la subida se programa. Hasta ahora, 277 vídeos y 60.576 visualizaciones.",
    terminal: "Terminales en el navegador para el servidor de casa: PTY reales sobre un WebSocket binario, sesiones de tmux que sobreviven a los reinicios y sesiones grabadas con búsqueda de texto completo. Passkeys, TOTP y enlaces de solo lectura que caducan.",
    outreach: "Gestiona sin supervisión la prospección en frío y las respuestas de seis marcas de negocios locales, a través de mi propio servidor de correo, con límites diarios estrictos y traspaso a una persona tras cuatro respuestas. 1.110 correos desde julio de 2026.",
    jarvis: "Un agente de voz manos libres para Linux con herramientas MCP para la shell, el navegador, el sistema de archivos y el escritorio. Cada llamada a una herramienta se clasifica como segura, a confirmar o peligrosa antes de ejecutarse. Código abierto.",
    mimic: "Copy trading. Un único worker consulta cada cartera vigilada una sola vez para toda la plataforma y reparte las operaciones entre los seguidores, con claves cifradas y aislamiento por usuario. Web, Android e iOS.",
    classio: "Un sistema de información escolar para colegios checos y eslovacos: horarios, notas, asistencia, deberes y mensajes. Web, iOS y Android, con los datos alojados en Chequia.",
    freio: "Preparación para los exámenes de acceso a universidades checas: 1.400 tests y 63.600 preguntas en siete asignaturas, corregidos en el servidor y cubiertos por 396 archivos de pruebas.",
    lokwave: "Un motor multi-tenant detrás de seis productos que gestionan perfiles de Google Business para sectores checos, de dentistas a gimnasios. La IA redacta las respuestas a las reseñas y una persona las aprueba.",
    launchhub: "El panel de control desde el que opero mis productos: una app web, un worker, una CLI y un servidor MCP sobre un mismo núcleo compartido, de modo que una persona, un script y un agente lanzan exactamente la misma operación.",
    codescape: "Pega un repositorio público de GitHub y su grafo de imports se despliega desde el punto de entrada, con los archivos centrales y las dependencias circulares resaltados. Hecho en un hackathon.",
    gorillatype: "Una web de velocidad de mecanografía con modos por tiempo, por palabras y de citas, clasificaciones, torneos y clanes.",
    daylink: "Un asistente de voz offline-first para Android con datos cifrados con AES-256-GCM y tokens de API guardados en el Android Keystore. Mi trabajo de fin de bachillerato.",
  },
  experience: {
    taxy: {
      role: "Desarrollador full-stack sénior, IA e integraciones",
      place: "Praga, híbrido",
      text: "Desarrollo de principio a fin, del diseño al backend y el frontend hasta producción, con agentes de IA en todo el ciclo, desde el diseño hasta la revisión de código y las pruebas. Integraciones con servicios externos y APIs de terceros, y soporte a usuarios cuyas lecciones de producción vuelven directamente al desarrollo.",
    },
    cloudinfrastack: {
      role: "Ingeniero de software y desarrollador de soluciones de IA",
      place: "Praga, híbrido",
      text: "Generación de código con IA e IA aplicada para el sector de la construcción. Infraestructura en Kubernetes y AWS, apps de Android y administración de Linux.",
    },
    outlier: {
      role: "Entrenamiento de IA y desarrollo de software",
      place: "Remoto",
      text: "Entrené y evalué modelos de IA en corrección, razonamiento y calidad del código.",
    },
    freelance: {
      role: "Desarrollador de software",
      org: "Autónomo",
      place: "Praga, remoto",
      text: "Aplicaciones web full-stack para clientes, desde los requisitos y la comunicación con el cliente hasta el despliegue.",
    },
    frontend: {
      role: "Desarrollador frontend, a tiempo parcial",
      place: "Praga",
      text: "Arquitectura y funcionalidades de frontend en TypeScript.",
    },
    ddm: {
      role: "Instructor de robótica",
      place: "Praga",
      text: "Enseñé a niños los fundamentos de la programación y la robótica.",
    },
  },
  education: {
    vse: {
      school: "Universidad de Economía y Negocios de Praga",
      programme: "Grado en Informática Aplicada, Facultad de Informática y Estadística",
    },
    gchd: {
      school: "Gymnázium Christiana Dopplera",
      programme: "Matemáticas e informática",
    },
  },
  tools: {
    area: "Área",
    tools: "Herramientas",
    usedIn: "Usado en",
    areas: {
      agents: "Agentes y LLM",
      retrieval: "Retrieval",
      web: "Web y backend",
      python: "Python",
      data: "Datos y colas",
      infra: "Linux y hosting",
      cloud: "Nube",
      observability: "Observabilidad",
      mobile: "Móvil",
      testing: "Pruebas",
      media: "Multimedia",
    },
  },
  about: [
    "Nací en Rusia y vivo en Praga desde muy pequeño. El ruso y el checo son mis lenguas maternas; también trabajo en inglés y alemán.",
  ],
  contact: "Acepto proyectos freelance de ingeniería de IA, integraciones, automatización y DevOps.",
  footer: {
    source: "Código fuente",
    rendered: ({ date, time, cpu, threads, memory, load }) =>
      `Esta copia se renderizó el ${date} a las ${time}, hora de Praga, en un ${cpu} con ${threads} hilos y ${memory} GB de RAM, con una carga media de ${load}.`,
  },
};
