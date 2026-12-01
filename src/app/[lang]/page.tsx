import { Fragment } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CareerChart } from "@/components/career-chart";
import { CopyEmail } from "@/components/copy-email";
import { Flow } from "@/components/flow";
import { formatMonthRange } from "@/components/format";
import { LiveTrace } from "@/components/live-trace";
import { readMachine, RenderInfo } from "@/components/render-info";
import { Scenes } from "@/components/scenes";
import { SectionNav } from "@/components/section-nav";
import { Stack } from "@/components/stack";
import { getDictionary } from "@/content/dictionaries";
import { isLocale, localeNames, localePath, locales, siteUrl } from "@/content/i18n";
import { education, experience, featuredOrder, indexOrder, person, projects, tools } from "@/content/shared";
import type { Dictionary, ExperienceId, FeaturedId, IndexId, ProjectId, RenderInfo as Machine } from "@/content/types";

// The trace and the Homelab readout report the machine that rendered the page.
export const revalidate = 60;

// "https://www.ripieno.xyz/" -> "ripieno.xyz"; repository URLs are too long to show.
const displayUrl = (href: string) =>
  href.startsWith("https://github.com/") ? "GitHub" : href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Staggered entrance for the hero; see [data-enter] in globals.css.
const enter = (order: number) => ({ "data-enter": "", style: { "--i": order } as React.CSSProperties });

// Hovering a project in the tools table marks every row that uses it.
const toolRefs = [...new Set(tools.flatMap((row) => row.usedIn))];
const toolCrossRefs = `${toolRefs.map((id) => `.tools:has([data-ref="${id}"]:hover) [data-ref="${id}"]`).join(",")}{opacity:1;background-color:var(--surface)}`;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const machine = readMachine(lang);

  const products = indexOrder.filter((id) => projects[id].preview);
  const others = indexOrder.filter((id) => !projects[id].preview);
  const nameWords = t.name.split(" ");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(t)) }} />
      <style href="tools-cross-refs" precedence="default">
        {toolCrossRefs}
      </style>
      <Scenes />
      <a className="skip-link" href="#main">
        {t.skipLink}
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="topbar-name" href="#top">
            {t.name}
          </a>
          <SectionNav
            label={t.sections.work}
            links={[
              { id: "work", label: t.sections.work },
              { id: "experience", label: t.sections.experience },
              { id: "tools", label: t.sections.tools },
              { id: "contact", label: t.sections.contact },
            ]}
          />
          <nav aria-label={t.languageLabel}>
            <ul className="languages">
              {locales.map((locale) => (
                <li key={locale}>
                  <a
                    href={localePath(locale)}
                    hrefLang={locale}
                    lang={locale}
                    title={localeNames[locale]}
                    aria-current={locale === lang ? "page" : undefined}
                  >
                    {locale.toUpperCase()}
                    {locale === lang ? <span className="language-mark" aria-hidden="true" /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" id="top" aria-labelledby="name">
          <div className="hero-meta" {...enter(0)}>
            <Image className="portrait" src="/me.png" alt="" width={800} height={800} sizes="4.5rem" priority />
            <p className="role">{t.role}</p>
          </div>
          <h1 id="name" className="hero-name">
            {nameWords.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? " " : null}
                <span className="rise">
                  <span style={{ "--i": index } as React.CSSProperties}>{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <div className="hero-copy">
            <p className="lead" {...enter(3)}>
              {t.intro[0]}
            </p>
            <div className="hero-side" {...enter(4)}>
              {t.intro.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="links">
                <li>
                  <a href={`mailto:${person.email}`}>{person.email}</a>{" "}
                  <CopyEmail email={person.email} copy={t.links.copy} copied={t.links.copied} />
                </li>
                <li>
                  <a href={person.github}>GitHub</a>
                </li>
                <li>
                  <a href={person.linkedin}>LinkedIn</a>
                </li>
                <li>
                  <a href={person.cv}>{t.links.cv}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="hero-trace" {...enter(5)}>
            <LiveTrace copy={t.trace} cpu={machine.cpu} locale={lang} />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <header className="wrap section-head">
            <h2 id="work-title">{t.sections.work}</h2>
            <ul className="work-index">
              {featuredOrder.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} data-ref={id}>
                    {projects[id].name}
                  </a>
                </li>
              ))}
            </ul>
          </header>
          {featuredOrder.map((id) => (
            <FeaturedProject key={id} id={id} t={t} machine={machine} />
          ))}
        </section>

        <Section id="more" title={t.sections.more}>
          <div className="products">
            {products.map((id) => (
              <ProjectCard key={id} id={id} t={t} />
            ))}
          </div>
          <div className="cards">
            {others.map((id) => (
              <ProjectCard key={id} id={id} t={t} />
            ))}
          </div>
        </Section>

        <Section id="experience" title={t.sections.experience}>
          <CareerChart
            now={new Date()}
            present={t.labels.present}
            positions={experience.map((item) => ({ ...item, label: t.experience[item.id].org ?? item.org }))}
          />
          <ol className="rows">
            {experience.map((item) => {
              const copy = t.experience[item.id];

              return (
                <li key={item.id} id={item.id} data-current={item.end ? undefined : ""}>
                  <p className="row-when">
                    <span>{formatMonthRange(lang, item.start, item.end, t.labels.present)}</span>
                    <span>{copy.place}</span>
                  </p>
                  <div className="row-main">
                    <h3>{copy.org ?? item.org}</h3>
                    <p>{copy.role}</p>
                  </div>
                  <p className="row-text">{copy.text}</p>
                </li>
              );
            })}
          </ol>
        </Section>

        <Section id="education" title={t.sections.education}>
          <ol className="rows">
            {education.map((item) => (
              <li key={item.id} data-current={item.end ? undefined : ""}>
                <p className="row-when">
                  <span>{formatMonthRange(lang, item.start, item.end, t.labels.present)}</span>
                </p>
                <div className="row-main">
                  <h3>{t.education[item.id].school}</h3>
                  <p>{t.education[item.id].programme}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="tools" title={t.sections.tools}>
          <table className="tools">
            <thead>
              <tr>
                <th scope="col">{t.tools.area}</th>
                <th scope="col">{t.tools.tools}</th>
                <th scope="col">{t.tools.usedIn}</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((row) => (
                <tr key={row.area}>
                  <th scope="row">{t.tools.areas[row.area]}</th>
                  <td>
                    <ul className="chips">
                      {row.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <ul className="refs" aria-label={t.tools.usedIn}>
                      {row.usedIn.map((id) => (
                        <li key={id}>
                          <a href={`#${id}`} data-ref={id}>
                            {referenceName(id, t)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section id="about" title={t.sections.about}>
          {t.about.map((paragraph) => (
            <p key={paragraph} className="statement">
              {paragraph}
            </p>
          ))}
        </Section>

        <section id="contact" className="scene contact" data-scene="ink" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">{t.sections.contact}</h2>
            <p className="contact-text">{t.contact}</p>
            <p className="contact-email">
              <a href={`mailto:${person.email}`}>{person.email}</a>{" "}
              <CopyEmail email={person.email} copy={t.links.copy} copied={t.links.copied} />
            </p>
            <ul className="links contact-links">
              <li>
                <a href={person.github}>GitHub</a>
              </li>
              <li>
                <a href={person.linkedin}>LinkedIn</a>
              </li>
              <li>
                <a href={person.cv}>{t.links.cv}</a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="scene footer" data-scene="ink">
        <div className="wrap">
          <p>{t.name}</p>
          <p>
            <a href={person.source}>{t.footer.source}</a>
          </p>
        </div>
      </footer>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

function FeaturedProject({ id, t, machine }: { id: FeaturedId; t: Dictionary; machine: Machine }) {
  const copy = t.featured[id];
  const { name, href, image, stack } = projects[id];
  const diagram = copy.flow || copy.stack;

  return (
    <article className="scene project" id={id} data-scene={id} aria-labelledby={`${id}-name`}>
      <div className="wrap">
        <header className="project-head">
          <p className="project-link">
            {href ? <a href={href}>{displayUrl(href)}</a> : <span>{t.labels.private}</span>}
          </p>
          <h3 id={`${id}-name`} className="project-name">
            <span className="rise">
              <span>{name}</span>
            </span>
          </h3>
          <p className="summary">{copy.summary}</p>
        </header>

        <div className="project-grid" data-wide={diagram ? undefined : ""}>
          <div className="project-text">
            <p className="body">{copy.body}</p>
            <dl className="facts">
              {copy.facts.map((fact) => (
                <div key={fact.term}>
                  <dt>{fact.term}</dt>
                  <dd>{fact.detail}</dd>
                </div>
              ))}
              <div>
                <dt>{t.labels.stack}</dt>
                <dd>
                  <ul className="chips">
                    {stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          {diagram ? (
            <div className="project-visual">
              {copy.flow ? <Flow caption={copy.flow.caption} legend={t.labels.gateLegend} steps={copy.flow.steps} /> : null}
              {copy.stack ? <Stack caption={copy.stack.caption} layers={copy.stack.layers} /> : null}
              {id === "homelab" ? (
                <div className="readout">
                  <span className="pulse" aria-hidden="true" />
                  <RenderInfo machine={machine} dict={t} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {copy.image && image ? (
          <figure className="shot">
            <div className="shot-frame">
              <Image src={image.src} alt={copy.image.alt} width={image.width} height={image.height} sizes="(max-width: 88rem) 100vw, 84rem" />
            </div>
            <figcaption>{copy.image.caption}</figcaption>
          </figure>
        ) : null}
      </div>
    </article>
  );
}

function ProjectCard({ id, t }: { id: IndexId; t: Dictionary }) {
  const { name, href, stack, preview } = projects[id];

  return (
    <article className="card" id={id} aria-labelledby={`${id}-name`} data-linked={href ? "" : undefined}>
      {preview ? (
        <div className="card-shot">
          <Image src={preview.src} alt="" width={preview.width} height={preview.height} sizes="(max-width: 47.99rem) 100vw, (max-width: 74.99rem) 50vw, 42rem" />
        </div>
      ) : null}
      <div className="card-head">
        <h3 id={`${id}-name`}>{name}</h3>
        {href ? (
          <a className="card-link" href={href}>
            {displayUrl(href)}
          </a>
        ) : (
          <span className="card-link">{t.labels.private}</span>
        )}
      </div>
      <p>{t.index[id]}</p>
      <p className="card-stack">{stack.join(", ")}</p>
    </article>
  );
}

function referenceName(id: ProjectId | ExperienceId, t: Dictionary) {
  if (id in projects) return projects[id as ProjectId].name;
  const job = experience.find((item) => item.id === id);
  return t.experience[id as ExperienceId].org ?? job?.org ?? id;
}

function personJsonLd(t: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: t.name === person.name ? undefined : t.name,
    url: siteUrl,
    email: `mailto:${person.email}`,
    jobTitle: t.experience.taxy.role,
    worksFor: [
      { "@type": "Organization", name: "TAXY" },
      { "@type": "Organization", name: "Cloudinfrastack" },
    ],
    address: { "@type": "PostalAddress", addressLocality: "Prague", addressCountry: "CZ" },
    sameAs: [person.github, person.linkedin, person.instagram],
  };
}
