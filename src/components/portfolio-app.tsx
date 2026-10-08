"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Activity,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Braces,
  Check,
  ChevronDown,
  ChevronRight,
  Command,
  Database,
  Eye,
  FileDown,
  FileText,
  Filter,
  GitBranch,
  Globe2,
  LayoutDashboard,
  MapPin,
  Moon,
  MousePointer2,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Sun,
  ArrowUp,
  Layers3,
  Terminal,
} from "lucide-react";
import {
  architectureViews,
  copilotPrompts,
  cvFilters,
  experience,
  languages,
  proofSignals,
  projects,
  skillGroups,
  skillGraphNodes,
  socialLinks,
  systemSignals,
  terminalCommands,
  translations,
  uiText,
  visualModes,
  type Language,
  type VisualMode,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const STORAGE_KEYS = {
  language: "danila-portfolio-language",
  visualMode: "danila-portfolio-visual-mode",
};

const modeShortcuts: Record<string, VisualMode> = {
  "1": "modern",
  "2": "1980s",
  "3": "1990s",
  "4": "2000s",
  "5": "2010s",
  "6": "windows1",
};

const navTargets = [
  "#profile",
  "#system",
  "#modes",
  "#lab",
  "#projects",
  "#architecture",
  "#experience",
  "#cv",
  "#skill-graph",
  "#skills",
  "#timeline",
  "#contact",
];

const languageCodes = languages.map((item) => item.code);
const visualModeIds = visualModes.map((item) => item.id);

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onStoreChange);

      return () => media.removeEventListener("change", onStoreChange);
    },
    [query],
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function useStoredPreference<T extends string>(key: string, fallback: T, values: readonly T[]) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") {
        return () => undefined;
      }

      window.addEventListener("storage", onStoreChange);
      return () => window.removeEventListener("storage", onStoreChange);
    },
    [],
  );
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") {
      return fallback;
    }

    const saved = window.localStorage.getItem(key) as T | null;
    return saved && values.includes(saved) ? saved : fallback;
  }, [fallback, key, values]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function PortfolioApp() {
  const storedLanguage = useStoredPreference(STORAGE_KEYS.language, "en" as Language, languageCodes);
  const storedVisualMode = useStoredPreference(STORAGE_KEYS.visualMode, "modern" as VisualMode, visualModeIds);
  const [languageOverride, setLanguageOverride] = useState<Language | null>(null);
  const [visualModeOverride, setVisualModeOverride] = useState<VisualMode | null>(null);
  const language = languageOverride ?? storedLanguage;
  const visualMode = visualModeOverride ?? storedVisualMode;
  const { resolvedTheme, setTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [proofMode, setProofMode] = useState(false);
  const mounted = useSyncExternalStore(
    useCallback(() => () => undefined, []),
    () => true,
    () => false,
  );

  const updateLanguage = useCallback((nextLanguage: Language) => {
    setLanguageOverride(nextLanguage);
    window.localStorage.setItem(STORAGE_KEYS.language, nextLanguage);
  }, []);

  const updateVisualMode = useCallback((nextMode: VisualMode) => {
    setVisualModeOverride(nextMode);
    window.localStorage.setItem(STORAGE_KEYS.visualMode, nextMode);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }

      const nextMode = modeShortcuts[event.key];
      if (nextMode) {
        updateVisualMode(nextMode);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [updateVisualMode]);

  useEffect(() => {
    function handleScroll() {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      setScrollProgress(Math.min(1, Math.max(0, progress)));
      setShowScrollTop(window.scrollY > 560);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copy = translations[language];
  const theme = mounted ? resolvedTheme ?? "dark" : "dark";

  return (
    <main className={cn("portfolio-root", `mode-${visualMode}`, theme === "light" && "theme-light", proofMode && "proof-mode")}>
      <BackgroundSystem visualMode={visualMode} reduceMotion={shouldReduceMotion ?? false} />

      <div className="site-frame">
        <Header
          language={language}
          setLanguage={updateLanguage}
          visualMode={visualMode}
          setVisualMode={updateVisualMode}
          theme={theme}
          setTheme={setTheme}
          copy={copy}
        />

        <Hero copy={copy} language={language} visualMode={visualMode} reduceMotion={shouldReduceMotion ?? false} />

        <CapabilityMarquee language={language} reduceMotion={shouldReduceMotion ?? false} />

        <SystemDashboard language={language} reduceMotion={shouldReduceMotion ?? false} />

        <ModeDeck visualMode={visualMode} setVisualMode={updateVisualMode} copy={copy} language={language} />

        <PortfolioLab
          language={language}
          proofMode={proofMode}
          setProofMode={setProofMode}
          reduceMotion={shouldReduceMotion ?? false}
        />

        <ProjectSection copy={copy} language={language} reduceMotion={shouldReduceMotion ?? false} />

        <ArchitectureSection language={language} reduceMotion={shouldReduceMotion ?? false} />

        <ExperienceSection copy={copy} language={language} reduceMotion={shouldReduceMotion ?? false} />

        <InteractiveCvSection language={language} reduceMotion={shouldReduceMotion ?? false} />

        <SkillGraphSection language={language} reduceMotion={shouldReduceMotion ?? false} />

        <SkillsSection copy={copy} language={language} />

        <TimelineSection copy={copy} language={language} />

        <ContactSection copy={copy} language={language} />
      </div>

      {showScrollTop ? (
        <motion.button
          className="scroll-top-button"
          type="button"
          style={{ "--scroll-progress": `${scrollProgress * 360}deg` } as CSSProperties}
          aria-label={uiText.ariaScrollTop[language]}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="scroll-top-content">
            <ArrowUp size={18} />
            <span>{uiText.top[language]}</span>
          </span>
        </motion.button>
      ) : null}
    </main>
  );
}

function Header({
  language,
  setLanguage,
  visualMode,
  setVisualMode,
  theme,
  setTheme,
  copy,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;
  theme: string | undefined;
  setTheme: (theme: string) => void;
  copy: (typeof translations)[Language];
}) {
  return (
    <header className="site-header">
      <a className="brand" href="#profile" aria-label="Danila Sergejevič Anikin">
        <Image
          src="/me.png"
          alt="Danila Sergejevič Anikin"
          width={36}
          height={36}
          className="brand-avatar"
          priority
        />
        <span>
          <strong>Danila</strong>
          <small>AI / DevOps / Software</small>
        </span>
      </a>

      <nav className="primary-nav" aria-label={uiText.ariaPrimaryNav[language]}>
        {copy.nav.map((item, index) => (
          <a href={navTargets[index] ?? "#profile"} key={item}>
            {item}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <CustomSelect
          label={copy.languageLabel}
          value={language}
          options={languages.map((item) => ({
            value: item.code,
            label: item.native,
            meta: item.label[language],
          }))}
          onChange={(value) => setLanguage(value as Language)}
        />

        <CustomSelect
          label={copy.modeLabel}
          value={visualMode}
          options={visualModes.map((mode) => ({
            value: mode.id,
            label: mode.label[language],
            meta: mode.short[language],
          }))}
          onChange={(value) => setVisualMode(value as VisualMode)}
          wide
        />

        <button
          className="icon-button"
          type="button"
          aria-label={`${copy.themeLabel}: ${theme === "dark" ? copy.dark : copy.light}`}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
}

function CustomSelect({
  label,
  value,
  options,
  onChange,
  wide = false,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string; meta: string }>;
  onChange: (value: string) => void;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value) ?? options[0];

  return (
    <div className={cn("custom-select", wide && "wide")} onBlur={() => setOpen(false)}>
      <span>{label}</span>
      <button
        className="custom-select-trigger"
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span>
          <strong>{selected.label}</strong>
          <small>{selected.meta}</small>
        </span>
        <ChevronDown size={16} />
      </button>

      {open ? (
        <motion.div
          className="custom-select-menu"
          role="listbox"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={cn(option.value === value && "is-selected")}
              key={option.value}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
            >
              <span>{option.label}</span>
              <small>{option.meta}</small>
            </button>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}

function Hero({
  copy,
  language,
  visualMode,
  reduceMotion,
}: {
  copy: (typeof translations)[Language];
  language: Language;
  visualMode: VisualMode;
  reduceMotion: boolean;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const isMobile = useMediaQuery("(max-width: 640px)");
  const activeRole = copy.roleWords[roleIndex % copy.roleWords.length];
  const roleDirection = roleIndex % 2 === 0 ? 1 : -1;
  const roleMotion = isMobile
    ? {
        initial: { x: roleDirection * 14, opacity: 1 },
        animate: { x: 0, opacity: 1 },
      }
    : {
        initial: { y: 24, opacity: 1 },
        animate: { y: 0, opacity: 1 },
      };

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % copy.roleWords.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [copy.roleWords.length, reduceMotion]);

  return (
    <section className="hero-section" id="profile">
      <div className="hero-copy">
        <p className="eyebrow">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <div className="role-rotator" aria-live="polite">
          <span>{copy.subtitle}</span>
          <span className="role-window">
            <motion.strong
              key={activeRole}
              initial={reduceMotion ? false : roleMotion.initial}
              animate={reduceMotion ? undefined : roleMotion.animate}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeRole}
            </motion.strong>
          </span>
        </div>
        <p className="hero-intro">{copy.intro}</p>

        <div className="hero-signal-row" aria-label={uiText.heroPanel[language]}>
          {uiText.heroSignals.map((signal) => (
            <span key={signal.en}>{signal[language]}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            {copy.primaryCta}
            <ArrowUpRight size={17} />
          </a>
          <a className="button-secondary" href="/cv/danila-anikin-cv.pdf?v=4">
            {copy.secondaryCta}
            <FileDown size={17} />
          </a>
        </div>

        <p className="cv-note">{copy.cvNote}</p>
      </div>

      <HeroShowcase language={language} visualMode={visualMode} reduceMotion={reduceMotion} />
    </section>
  );
}

function HeroShowcase({
  language,
  visualMode,
  reduceMotion,
}: {
  language: Language;
  visualMode: VisualMode;
  reduceMotion: boolean;
}) {
  const initial = reduceMotion ? false : { opacity: 0, x: 26, filter: "blur(10px)" };
  const animate = reduceMotion ? undefined : { opacity: 1, x: 0, filter: "blur(0px)" };

  return (
    <motion.div
      className={cn("hero-showcase", `hero-showcase-${visualMode}`)}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.5, ease: "easeOut" }}
      aria-label={`${visualModes.find((mode) => mode.id === visualMode)?.label[language] ?? visualMode} · ${uiText.heroPanel[language]}`}
    >
      {visualMode === "modern" ? <ModernHeroPanel language={language} reduceMotion={reduceMotion} /> : null}
      {visualMode === "1980s" ? <EightiesHeroPanel reduceMotion={reduceMotion} /> : null}
      {visualMode === "1990s" ? <NinetiesHeroPanel language={language} /> : null}
      {visualMode === "2000s" ? <TwoThousandsHeroPanel language={language} reduceMotion={reduceMotion} /> : null}
      {visualMode === "2010s" ? <TwentyTensHeroPanel language={language} /> : null}
      {visualMode === "windows1" ? <WindowsOneHeroPanel language={language} /> : null}
    </motion.div>
  );
}

function ModernHeroPanel({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  return (
    <div className="hero-console">
      <div className="lab-window-bar">
        <span />
        <span />
        <span />
        <code>danila.engine</code>
      </div>
      <div className="hero-console-body">
        <div className="console-status">
          <LayoutDashboard size={20} />
          <div>
            <small>{uiText.consoleKicker[language]}</small>
            <strong>{systemSignals[0].value[language]}</strong>
          </div>
        </div>
        <div className="console-grid">
          {uiText.consoleItems.map((item, index) => (
            <motion.span
              key={item.en}
              animate={reduceMotion ? undefined : { opacity: [0.62, 1, 0.62] }}
              transition={{ duration: 2.4, delay: index * 0.28, repeat: Infinity, ease: "easeInOut" }}
            >
              <Check size={14} />
              {item[language]}
            </motion.span>
          ))}
        </div>
        <div className="console-command">
          <code>$ run portfolio --proof --mode=modern</code>
          <a href="#lab">
            {uiText.openLab[language]}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

function EightiesHeroPanel({ reduceMotion }: { reduceMotion: boolean }) {
  const rows = ["BOOT DANILA_SYS", "LOAD AI_TOOLS", "MOUNT /DEVOPS", "READY."];

  return (
    <div className="retro-terminal">
      <div className="retro-screen">
        {rows.map((row, index) => (
          <motion.code
            key={row}
            animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.8, delay: index * 0.18, repeat: Infinity, ease: "easeInOut" }}
          >
            {">"} {row}
          </motion.code>
        ))}
      </div>
      <div className="retro-meter">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function NinetiesHeroPanel({ language }: { language: Language }) {
  return (
    <div className="web-directory">
      <div className="web-directory-title">
        <strong>{uiText.ninetiesTitle[language]}</strong>
        <small>{uiText.ninetiesTagline[language]}</small>
      </div>
      <div className="directory-links">
        {["AI.htm", "LINUX.htm", "PROJECTS.htm", "CV.pdf"].map((item) => (
          <a href={item === "CV.pdf" ? "/cv/danila-anikin-cv.pdf?v=4" : "#lab"} key={item}>
            {item}
          </a>
        ))}
      </div>
      <div className="hit-counter" aria-label={uiText.ariaCounter[language]}>
        {["0", "0", "0", "4", "2", "1"].map((digit, index) => (
          <span key={`${digit}-${index}`}>{digit}</span>
        ))}
      </div>
    </div>
  );
}

function TwoThousandsHeroPanel({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  return (
    <div className="glossy-launcher">
      <div className="launcher-tabs">
        <span>{uiText.launchTabHome[language]}</span>
        <span>{uiText.launchTabProjects[language]}</span>
        <span>AI</span>
      </div>
      <div className="launcher-core">
        <Rocket size={34} />
        <div>
          <small>{uiText.launchKicker[language]}</small>
          <strong>Ripieno + Lokwave + Freio</strong>
        </div>
      </div>
      <motion.div
        className="launcher-progress"
        animate={reduceMotion ? undefined : { backgroundPosition: ["0% 0%", "120% 0%"] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
      />
      <div className="launcher-badges">
        <span>Web 2.0</span>
        <span>{uiText.launchBadgeFast[language]}</span>
        <span>{uiText.launchBadgeShipped[language]}</span>
      </div>
    </div>
  );
}

function TwentyTensHeroPanel({ language }: { language: Language }) {
  return (
    <div className="flat-dashboard">
      <div className="flat-card primary">
        <Activity size={22} />
        <span>{uiText.flatDelivery[language]}</span>
        <strong>{uiText.flatReady[language]}</strong>
      </div>
      <div className="flat-bars">
        {["AI", "Web", "Linux", "DevOps"].map((item, index) => (
          <div key={item}>
            <span>{item}</span>
            <i style={{ width: `${92 - index * 9}%` }} />
          </div>
        ))}
      </div>
      <div className="flat-stat-row">
        <span>{`${projects.length} ${uiText.flatProjects[language]}`}</span>
        <span>{uiText.flatRoles[language]}</span>
        <span>{uiText.flatLanguages[language]}</span>
      </div>
    </div>
  );
}

function WindowsOneHeroPanel({ language }: { language: Language }) {
  return (
    <div className="win-one-desktop">
      <div className="win-one-menu">
        <span>{uiText.winFile[language]}</span>
        <span>{uiText.winView[language]}</span>
        <span>{uiText.winRun[language]}</span>
      </div>
      <div className="win-one-window">
        <div className="win-one-title">DANILA.EXE</div>
        <div className="win-one-icons">
          {["AI", "DEV", "LIN", "CV"].map((item) => (
            <a href={item === "CV" ? "/cv/danila-anikin-cv.pdf?v=4" : "#lab"} key={item}>
              <FileText size={20} />
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExperienceSection({
  copy,
  language,
  reduceMotion,
}: {
  copy: (typeof translations)[Language];
  language: Language;
  reduceMotion: boolean;
}) {
  return (
    <Reveal as="section" className="content-section experience-section" id="experience">
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">{uiText.experienceEyebrow[language]}</p>
          <h2>{copy.experienceTitle}</h2>
        </div>
        <p>{copy.experienceIntro}</p>
      </div>

      <div className="experience-grid">
        {experience.map((item, index) => (
          <motion.article
            className="experience-card"
            key={item.company}
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.24 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
            whileHover={reduceMotion ? undefined : { y: -5 }}
          >
            <div className="experience-topline">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <small>{item.kind[language]}</small>
            </div>
            <div className="experience-title">
              <Layers3 size={22} />
              <div>
                <h3>{item.company}</h3>
                <p>{item.role[language]}</p>
              </div>
            </div>
            <ul>
              {item.points.map((point) => (
                <li key={point.en}>{point[language]}</li>
              ))}
            </ul>
            <div className="tag-row">
              {item.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}

function CapabilityMarquee({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const items = uiText.marquee.map((item) => item[language]);

  return (
    <section className="capability-marquee" aria-label={uiText.ariaCapabilities[language]}>
      <motion.div
        className="marquee-track"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>
            <Sparkles size={15} />
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}

function ModeDeck({
  visualMode,
  setVisualMode,
  copy,
  language,
}: {
  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;
  copy: (typeof translations)[Language];
  language: Language;
}) {
  return (
    <Reveal as="section" className="mode-deck" id="modes" aria-label={copy.modeLabel}>
      <div className="section-heading compact">
        <p className="eyebrow">{copy.modeLabel}</p>
        <h2>{copy.command}</h2>
      </div>

      <div className="mode-grid">
        {visualModes.map((mode, index) => (
          <button
            className={cn("mode-tile", visualMode === mode.id && "is-active")}
            key={mode.id}
            type="button"
            onClick={() => setVisualMode(mode.id)}
            aria-pressed={visualMode === mode.id}
          >
            <span className="shortcut">{index + 1}</span>
            <strong>{mode.label[language]}</strong>
            <small>{mode.short[language]}</small>
          </button>
        ))}
      </div>
    </Reveal>
  );
}

function SystemDashboard({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const icons = [LayoutDashboard, Rocket, Activity, Globe2];

  return (
    <Reveal as="section" className="system-dashboard" id="system" aria-label={uiText.ariaSystemDashboard[language]}>
      <div className="section-heading compact">
        <p className="eyebrow">{uiText.systemEyebrow[language]}</p>
        <h2>{uiText.systemTitle[language]}</h2>
      </div>

      <div className="status-grid">
        {systemSignals.map((signal, index) => {
          const Icon = icons[index % icons.length];

          return (
            <motion.article
              className="status-card"
              key={signal.label.en}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.36, delay: index * 0.04, ease: "easeOut" }}
            >
              <div className="status-icon">
                <Icon size={21} />
              </div>
              <span>{signal.label[language]}</span>
              <strong>{signal.value[language]}</strong>
              <p>{signal.detail[language]}</p>
            </motion.article>
          );
        })}
      </div>
    </Reveal>
  );
}

function PortfolioLab({
  language,
  proofMode,
  setProofMode,
  reduceMotion,
}: {
  language: Language;
  proofMode: boolean;
  setProofMode: (value: boolean) => void;
  reduceMotion: boolean;
}) {
  return (
    <Reveal as="section" className="content-section portfolio-lab" id="lab" aria-label={uiText.ariaLab[language]}>
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">{uiText.labEyebrow[language]}</p>
          <h2>{uiText.labTitle[language]}</h2>
        </div>
        <p>{uiText.labIntro[language]}</p>
      </div>

      <div className="lab-grid">
        <CopilotPanel language={language} reduceMotion={reduceMotion} />
        <TerminalPanel language={language} reduceMotion={reduceMotion} />
        <ProofPanel language={language} proofMode={proofMode} setProofMode={setProofMode} reduceMotion={reduceMotion} />
      </div>
    </Reveal>
  );
}

function CopilotPanel({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const [query, setQuery] = useState(copilotPrompts[0].question[language]);
  const [prevLanguage, setPrevLanguage] = useState(language);

  if (prevLanguage !== language) {
    setPrevLanguage(language);
    setQuery(copilotPrompts[0].question[language]);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const selectedPrompt =
    copilotPrompts.find((prompt) => {
      const questionMatches = prompt.question[language].toLowerCase().includes(normalizedQuery);
      const keywordMatches = prompt.keywords.some((keyword) => normalizedQuery.includes(keyword));

      return normalizedQuery.length > 1 && (questionMatches || keywordMatches);
    }) ?? copilotPrompts[0];

  return (
    <motion.article
      className="lab-panel copilot-panel"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div className="lab-panel-header">
        <Bot size={22} />
        <div>
          <p className="panel-kicker">{uiText.copilotKicker[language]}</p>
          <h3>{uiText.copilotTitle[language]}</h3>
        </div>
      </div>

      <label className="copilot-search">
        <Search size={17} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={uiText.copilotPlaceholder[language]}
        />
      </label>

      <div className="prompt-row">
        {copilotPrompts.map((prompt) => (
          <button type="button" key={prompt.question.en} onClick={() => setQuery(prompt.question[language])}>
            {prompt.question[language]}
          </button>
        ))}
      </div>

      <motion.div
        className="copilot-answer"
        key={selectedPrompt.question.en}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <span>{uiText.matchedAnswer[language]}</span>
        <p>{selectedPrompt.answer[language]}</p>
        <div className="tag-row">
          {selectedPrompt.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
}

function TerminalPanel({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const [activeCommand, setActiveCommand] = useState(0);
  const command = terminalCommands[activeCommand];

  return (
    <motion.article
      className="lab-panel terminal-panel"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div className="lab-window-bar">
        <span />
        <span />
        <span />
        <code>portfolio.shell</code>
      </div>

      <div className="terminal-body">
        <div className="terminal-command-list">
          {terminalCommands.map((item, index) => (
            <button
              className={cn(index === activeCommand && "is-active")}
              type="button"
              key={item.command}
              onClick={() => setActiveCommand(index)}
            >
              <Command size={14} />
              <span>{item.command}</span>
            </button>
          ))}
        </div>

        <motion.div
          className="terminal-output"
          key={command.command}
          initial={reduceMotion ? false : { opacity: 0, x: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <span className="terminal-prompt">$ {command.command}</span>
          <small>{command.description[language]}</small>
          {command.output.map((line) => (
            <p key={line.en}>{line[language]}</p>
          ))}
        </motion.div>
      </div>
    </motion.article>
  );
}

function ProofPanel({
  language,
  proofMode,
  setProofMode,
  reduceMotion,
}: {
  language: Language;
  proofMode: boolean;
  setProofMode: (value: boolean) => void;
  reduceMotion: boolean;
}) {
  return (
    <motion.article
      className="lab-panel proof-panel"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div className="lab-panel-header">
        <ShieldCheck size={22} />
        <div>
          <p className="panel-kicker">{uiText.proofKicker[language]}</p>
          <h3>{uiText.proofTitle[language]}</h3>
        </div>
      </div>

      <button
        className={cn("proof-toggle", proofMode && "is-active")}
        type="button"
        aria-pressed={proofMode}
        onClick={() => setProofMode(!proofMode)}
      >
        <span>
          <Eye size={17} />
          {proofMode ? uiText.proofActive[language] : uiText.proofActivate[language]}
        </span>
        <strong>{proofMode ? uiText.toggleOn[language] : uiText.toggleOff[language]}</strong>
      </button>

      <div className="proof-stack">
        {proofSignals.map((signal, index) => (
          <motion.div
            className="proof-signal"
            key={signal.label.en}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.28, delay: index * 0.03, ease: "easeOut" }}
          >
            <span>{signal.label[language]}</span>
            <strong>{signal.value[language]}</strong>
            {proofMode ? <p>{signal.detail[language]}</p> : null}
            <div className="tag-row">
              {signal.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

function ProjectSection({
  copy,
  language,
  reduceMotion,
}: {
  copy: (typeof translations)[Language];
  language: Language;
  reduceMotion: boolean;
}) {
  return (
    <Reveal as="section" className="content-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">{uiText.portfolioEyebrow[language]}</p>
        <h2>{copy.projectsTitle}</h2>
        <p>{copy.projectsIntro}</p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => {
          const suiteLinks = (
            project as { stackLinks?: Record<string, string> }
          ).stackLinks;
          const href = project.href;
          const linkLabel = href?.includes("github.com/")
            ? uiText.openRepository[language]
            : href?.includes("youtube.com/")
              ? uiText.openChannel[language]
              : copy.openProject;
          return (
          <motion.div
            className={cn("project-card", `accent-${project.accent}`, suiteLinks && "is-suite")}
            initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -34 : 34, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.16 }}
            key={project.title}
            whileHover={reduceMotion ? undefined : { y: -5 }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: "easeOut" }}
          >
            {!suiteLinks && href && (
              <a
                className="card-cover"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={project.title}
              />
            )}
            <div className="project-preview">
              {!suiteLinks && (
                <div className="browser-bar">
                  <span />
                  <span />
                  <span />
                  <code>{href ? href.replace("https://", "") : uiText.privateProject[language]}</code>
                </div>
              )}
              <Image
                src={project.image}
                alt={`${project.title} — ${uiText.projectPreview[language]}`}
                width={1440}
                height={1000}
                sizes="(max-width: 900px) 100vw, 50vw"
                priority={index === 0}
              />
              <span className="preview-shine" />
              {suiteLinks && (
                // Klikací mřížka 3×2 nad kompozitním náhledem — každá dlaždice
                // otevře svůj web (pořadí stack == pořadí dlaždic v obrázku).
                <div className="suite-map">
                  {project.stack.map((tag) => (
                    <a
                      key={tag}
                      href={suiteLinks[tag]}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={tag}
                      title={tag}
                    />
                  ))}
                </div>
              )}
              {!suiteLinks && href && (
                <div className="preview-badge">
                  <span>{linkLabel}</span>
                  <ArrowUpRight size={14} />
                </div>
              )}
            </div>

            <div className="project-body">
              <p className="project-eyebrow">{project.eyebrow[language]}</p>
              <div className="project-title-row">
                <h3>{project.title}</h3>
                {!suiteLinks && href && <ArrowUpRight size={20} />}
              </div>
              <p>{project.description[language]}</p>
              <strong>{project.impact[language]}</strong>
              <div className="tag-row">
                {project.stack.map((tag) => {
                  const tagHref = suiteLinks?.[tag];
                  return tagHref ? (
                    <a
                      className="tag-link"
                      href={tagHref}
                      target="_blank"
                      rel="noreferrer"
                      key={tag}
                    >
                      {tag}
                    </a>
                  ) : (
                    <span key={tag}>{tag}</span>
                  );
                })}
              </div>
            </div>
          </motion.div>
          );
        })}
      </div>
    </Reveal>
  );
}

function ArchitectureSection({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const [activeProject, setActiveProject] = useState(0);
  const active = architectureViews[activeProject];
  const layerIcons = [MousePointer2, Database, Server, GitBranch];

  return (
    <Reveal as="section" className="content-section architecture-section" id="architecture" aria-label={uiText.ariaArchitecture[language]}>
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">{uiText.architectureEyebrow[language]}</p>
          <h2>{uiText.architectureTitle[language]}</h2>
        </div>
        <p>{uiText.architectureIntro[language]}</p>
      </div>

      <div className="architecture-shell">
        <div className="architecture-tabs" role="tablist" aria-label={uiText.ariaSelectArchitecture[language]}>
          {architectureViews.map((view, index) => (
            <button
              className={cn(index === activeProject && "is-active")}
              type="button"
              role="tab"
              aria-selected={index === activeProject}
              key={view.project}
              onClick={() => setActiveProject(index)}
            >
              <Braces size={16} />
              {view.project}
            </button>
          ))}
        </div>

        <motion.div
          className="architecture-map"
          key={active.project}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <div className="architecture-intro">
            <div>
              <span>{uiText.selectedSystem[language]}</span>
              <h3>{active.project}</h3>
            </div>
            <a href={active.href} target="_blank" rel="noreferrer">
              {uiText.openLive[language]}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p>{active.summary[language]}</p>

          <div className="architecture-layers">
            {active.layers.map((layer, index) => {
              const Icon = layerIcons[index % layerIcons.length];

              return (
                <motion.article
                  className="architecture-layer"
                  key={layer.name.en}
                  initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.26, delay: index * 0.04, ease: "easeOut" }}
                >
                  <Icon size={20} />
                  <h4>{layer.name[language]}</h4>
                  <p>{layer.detail[language]}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="architecture-flow">
            {active.flow.map((step, index) => (
              <span key={step.en}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                {step[language]}
              </span>
            ))}
          </div>

          <div className="tag-row">
            {active.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

function InteractiveCvSection({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const [activeFilter, setActiveFilter] = useState(cvFilters[0].id);
  const selectedFilter = cvFilters.find((filter) => filter.id === activeFilter) ?? cvFilters[0];
  const filteredExperience = experience.filter((item) => selectedFilter.experience.includes(item.company));

  return (
    <Reveal as="section" className="content-section cv-section" id="cv" aria-label={uiText.ariaCv[language]}>
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">{uiText.cvEyebrow[language]}</p>
          <h2>{uiText.cvTitle[language]}</h2>
        </div>
        <p>{uiText.cvIntro[language]}</p>
      </div>

      <div className="cv-explorer">
        <div className="cv-sidebar">
          <div className="cv-sidebar-title">
            <Filter size={18} />
            <span>{uiText.chooseTrack[language]}</span>
          </div>
          {cvFilters.map((filter) => (
            <button
              className={cn(filter.id === activeFilter && "is-active")}
              type="button"
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label[language]}
            </button>
          ))}
          <a className="button-secondary" href="/cv/danila-anikin-cv.pdf?v=4">
            {uiText.downloadPdf[language]}
            <FileDown size={16} />
          </a>
        </div>

        <motion.div
          className="cv-results"
          key={selectedFilter.id}
          initial={reduceMotion ? false : { opacity: 0, x: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.26, ease: "easeOut" }}
        >
          <div className="cv-results-head">
            <FileText size={22} />
            <div>
              <span>{`${selectedFilter.label[language]} ${uiText.trackSuffix[language]}`}</span>
              <h3>{selectedFilter.summary[language]}</h3>
            </div>
          </div>

          <div className="cv-role-grid">
            {filteredExperience.map((item) => (
              <article className="cv-role" key={item.company}>
                <span>{item.kind[language]}</span>
                <h4>{item.company}</h4>
                <p>{item.role[language]}</p>
              </article>
            ))}
          </div>

          <div className="tag-row">
            {selectedFilter.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

function SkillGraphSection({ language, reduceMotion }: { language: Language; reduceMotion: boolean }) {
  const [activeNode, setActiveNode] = useState(skillGraphNodes[0].id);
  const selectedNode = skillGraphNodes.find((node) => node.id === activeNode) ?? skillGraphNodes[0];

  return (
    <Reveal as="section" className="content-section skill-graph-section" id="skill-graph" aria-label={uiText.ariaSkillGraph[language]}>
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">{uiText.graphEyebrow[language]}</p>
          <h2>{uiText.graphTitle[language]}</h2>
        </div>
        <p>{uiText.graphIntro[language]}</p>
      </div>

      <div className="skill-graph-layout">
        <div className="skill-graph" aria-label={uiText.ariaSkillNodes[language]}>
          <div className="skill-hub">
            <Terminal size={23} />
            <strong>Danila</strong>
          </div>
          {skillGraphNodes.map((node, index) => (
            <motion.button
              className={cn("skill-node", node.id === activeNode && "is-active")}
              type="button"
              key={node.id}
              onClick={() => setActiveNode(node.id)}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.32 }}
              transition={{ duration: 0.28, delay: index * 0.03, ease: "easeOut" }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {node.label[language]}
            </motion.button>
          ))}
        </div>

        <motion.article
          className="skill-node-detail"
          key={selectedNode.id}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          <p className="panel-kicker">{uiText.selectedNode[language]}</p>
          <h3>{selectedNode.label[language]}</h3>
          <p>{selectedNode.detail[language]}</p>
          <div className="connection-list">
            {selectedNode.links.map((link) => (
              <span key={link.en}>
                <GitBranch size={14} />
                {link[language]}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </Reveal>
  );
}

function SkillsSection({ copy, language }: { copy: (typeof translations)[Language]; language: Language }) {
  return (
    <Reveal as="section" className="content-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">{uiText.skillsEyebrow[language]}</p>
        <h2>{copy.skillsTitle}</h2>
        <p>{copy.skillsIntro}</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <motion.article
              className="skill-card"
              key={group.title.en}
              whileHover={{ y: -4, borderColor: "var(--accent)" }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div className="skill-title">
                <Icon size={22} />
                <h3>{group.title[language]}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill.en}>
                    <Check size={14} />
                    {skill[language]}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </Reveal>
  );
}

function TimelineSection({ copy, language }: { copy: (typeof translations)[Language]; language: Language }) {
  return (
    <Reveal as="section" className="content-section" id="timeline">
      <div className="section-heading">
        <p className="eyebrow">{uiText.educationEyebrow[language]}</p>
        <h2>{copy.timelineTitle}</h2>
        <p>{copy.timelineIntro}</p>
      </div>

      <div className="timeline">
        {copy.timeline.map(([title, text], index) => (
          <motion.article
            className="timeline-item"
            key={`${title}-${index}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
          >
            <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}

function ContactSection({ copy, language }: { copy: (typeof translations)[Language]; language: Language }) {
  return (
    <Reveal as="section" className="contact-section" id="contact">
      <div>
        <p className="eyebrow">{uiText.contactEyebrow[language]}</p>
        <h2>{copy.contactTitle}</h2>
        <p>{copy.contactIntro}</p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <MapPin size={21} />
          <span>{copy.location}</span>
        </div>
        <div className="contact-card">
          <BriefcaseBusiness size={21} />
          <span>{copy.status}</span>
        </div>
        {socialLinks.map((link) => {
          const Icon = link.icon;

          return (
            <a className="contact-card" href={link.href} target="_blank" rel="noreferrer" key={link.label}>
              <Icon size={21} />
              <span>{link.display}</span>
              <ChevronRight size={18} />
            </a>
          );
        })}
      </div>
    </Reveal>
  );
}

function Reveal({
  as = "div",
  className,
  children,
  ...props
}: {
  as?: "div" | "section";
  className?: string;
  children: React.ReactNode;
  id?: string;
  "aria-label"?: string;
}) {
  const Component = motion[as];
  const direction = props.id && props.id.length % 2 === 0 ? 1 : -1;
  const reduceMotion = useReducedMotion();

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x: direction * 30, y: 20, filter: "blur(10px)" }}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      // `amount: "some"` (spustí se, jakmile je vidět jakákoli část) místo číselného
      // prahu — sekce vyšší než viewport (např. projects na mobilu ~5500px) by jinak
      // nikdy nedosáhly potřebného % viditelnosti a zůstaly by navždy opacity:0.
      viewport={{ once: false, amount: "some" }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Component>
  );
}

function BackgroundSystem({
  visualMode,
  reduceMotion,
}: {
  visualMode: VisualMode;
  reduceMotion: boolean;
}) {
  return (
    <div className="background-system" aria-hidden="true">
      <div className="grid-layer" />
      <div className="scanline-layer" />
      <div className="noise-layer" />
      {visualMode === "modern" && !reduceMotion ? (
        <motion.div
          className="signal-layer"
          animate={{ backgroundPosition: ["0px 0px", "120px 80px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
      ) : null}
      <Sparkles className="corner-spark" size={22} />
      <Globe2 className="corner-globe" size={24} />
    </div>
  );
}
