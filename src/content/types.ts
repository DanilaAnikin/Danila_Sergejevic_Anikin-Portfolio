export type FeaturedId = "perennial" | "ripieno" | "mailagent" | "faktura" | "homelab";

export type IndexId =
  | "frem"
  | "terminal"
  | "outreach"
  | "jarvis"
  | "mimic"
  | "classio"
  | "freio"
  | "lokwave"
  | "launchhub"
  | "codescape"
  | "gorillatype"
  | "daylink";

export type ProjectId = FeaturedId | IndexId;

export type ExperienceId = "taxy" | "cloudinfrastack" | "outlier" | "freelance" | "frontend" | "ddm";

export type EducationId = "vse" | "gchd";

export type ToolAreaId =
  | "agents"
  | "retrieval"
  | "web"
  | "python"
  | "data"
  | "infra"
  | "cloud"
  | "observability"
  | "mobile"
  | "testing"
  | "media";

export type FlowStep = {
  label: string;
  note: string;
  /** A step that can stop the run (a check, a cap, a human). */
  gate?: boolean;
  /** A step that runs as several parallel instances. */
  many?: boolean;
};

export type Fact = { term: string; detail: string };

export type StackLayer = {
  label: string;
  items: string[];
  /** The layer traffic has to pass through. */
  gate?: boolean;
};

export type FeaturedCopy = {
  summary: string;
  body: string;
  flow?: { caption: string; steps: FlowStep[] };
  stack?: { caption: string; layers: StackLayer[] };
  image?: { alt: string; caption: string };
  facts: Fact[];
};

export type TraceCopy = {
  title: string;
  note: string;
  hops: { browser: string; edge: string; tunnel: string; router: string; app: string };
  tunnel: string;
  router: string;
  connect: string;
  firstByte: string;
  download: string;
  transferred: string;
  reused: string;
};

export type ExperienceCopy = {
  role: string;
  /** Overrides the organisation name where it needs translating. */
  org?: string;
  place: string;
  text: string;
};

export type EducationCopy = { school: string; programme: string };

export type RenderInfo = {
  date: string;
  time: string;
  cpu: string;
  threads: number;
  memory: number;
  load: string;
};

export type Dictionary = {
  /** The name as it is written in this language. */
  name: string;
  meta: { title: string; description: string };
  skipLink: string;
  languageLabel: string;
  role: string;
  intro: string[];
  trace: TraceCopy;
  links: {
    email: string;
    cv: string;
    copy: string;
    copied: string;
  };
  sections: {
    work: string;
    more: string;
    experience: string;
    education: string;
    tools: string;
    about: string;
    contact: string;
  };
  labels: {
    private: string;
    stack: string;
    present: string;
    gateLegend: string;
  };
  featured: Record<FeaturedId, FeaturedCopy>;
  index: Record<IndexId, string>;
  experience: Record<ExperienceId, ExperienceCopy>;
  education: Record<EducationId, EducationCopy>;
  tools: {
    area: string;
    tools: string;
    usedIn: string;
    areas: Record<ToolAreaId, string>;
  };
  about: string[];
  contact: string;
  footer: {
    source: string;
    rendered: (info: RenderInfo) => string;
  };
};
