"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/i18n";
import type { TraceCopy } from "@/content/types";

const hops = ["browser", "edge", "tunnel", "router", "app"] as const;

type Measured = {
  protocol?: string;
  edge?: string;
  connect?: number | "reused";
  firstByte?: number;
  download?: number;
  bytes?: number;
};

const protocolName = (value?: string) =>
  ({ h3: "HTTP/3", "http/3": "HTTP/3", h2: "HTTP/2", "http/2": "HTTP/2", "http/1.1": "HTTP/1.1" })[value ?? ""];

function readNavigation(): Measured {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!nav) return {};
  const connect = nav.connectEnd - nav.domainLookupStart;

  return {
    protocol: protocolName(nav.nextHopProtocol),
    connect: connect > 0.5 ? connect : "reused",
    firstByte: nav.responseStart - nav.requestStart,
    download: nav.responseEnd - nav.responseStart,
    bytes: nav.transferSize || nav.encodedBodySize || undefined,
  };
}

// Cloudflare answers /cdn-cgi/trace at the edge for every proxied hostname.
async function readEdge(): Promise<{ colo?: string; tls?: string; http?: string }> {
  if (!/(^|\.)anikin\.cz$/.test(location.hostname)) return {};
  try {
    const response = await fetch("/cdn-cgi/trace", { cache: "no-store" });
    if (!response.ok) return {};
    const fields = Object.fromEntries(
      (await response.text())
        .trim()
        .split("\n")
        .map((line) => line.split("=")),
    );
    return { colo: fields.colo, tls: fields.tls?.replace(/^TLSv/, "TLS "), http: fields.http };
  } catch {
    return {};
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The path of the request that loaded this page, with numbers measured in the
 * visitor's browser. A packet runs out to the server and back once.
 */
export function LiveTrace({ copy, cpu, locale }: { copy: TraceCopy; cpu: string; locale: Locale }) {
  const [measured, setMeasured] = useState<Measured | null>(null);
  const [armed, setArmed] = useState(false);
  const [reached, setReached] = useState(-1);
  const [returned, setReturned] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      const edge = await readEdge();
      const nav = readNavigation();
      if (cancelled) return;
      setMeasured({
        ...nav,
        protocol: protocolName(edge.http) ?? nav.protocol,
        edge: [edge.colo, edge.tls].filter(Boolean).join(", ") || undefined,
      });

      if (still) {
        setReached(hops.length - 1);
        setReturned(true);
        return;
      }

      setArmed(true);
      // Let the hero entrance finish before the packet leaves.
      await wait(900);
      for (let hop = 0; hop < hops.length && !cancelled; hop += 1) {
        setReached(hop);
        await wait(hop === 0 ? 200 : 380);
      }
      await wait(250);
      if (!cancelled) setReturned(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const ms = new Intl.NumberFormat(locale, { style: "unit", unit: "millisecond", maximumFractionDigits: 0 });
  const kb = new Intl.NumberFormat(locale, { style: "unit", unit: "kilobyte", maximumFractionDigits: 1 });
  const show = (value: number | undefined) => (value === undefined ? "–" : ms.format(value));

  const meta: Record<(typeof hops)[number], string | undefined> = {
    browser: measured?.protocol,
    edge: measured?.edge,
    tunnel: copy.tunnel,
    router: copy.router,
    app: cpu,
  };

  const connect = typeof measured?.connect === "number" ? measured.connect : undefined;
  const metrics = [
    { key: "connect", label: copy.connect, value: measured?.connect === "reused" ? copy.reused : show(connect), on: reached >= 1, ms: connect },
    { key: "first-byte", label: copy.firstByte, value: show(measured?.firstByte), on: reached >= hops.length - 1, ms: measured?.firstByte },
    { key: "download", label: copy.download, value: show(measured?.download), on: returned, ms: measured?.download },
    { key: "transferred", label: copy.transferred, value: measured?.bytes ? kb.format(measured.bytes / 1000) : "–", on: returned },
  ];
  // The same three phases as a waterfall, each as wide as its share of the total.
  const phases = metrics.filter((metric) => metric.ms !== undefined && metric.ms > 0);
  const total = phases.reduce((sum, metric) => sum + (metric.ms ?? 0), 0);

  const covered = Math.max(reached, 0) / (hops.length - 1);
  const position = returned ? 0 : covered;

  return (
    <figure
      className="trace"
      aria-labelledby="trace-title"
      data-armed={armed || undefined}
      data-returning={returned || undefined}
      style={{ "--pos": position, "--fill": armed ? covered : 1 } as React.CSSProperties}
    >
      <figcaption className="trace-head">
        <span id="trace-title">
          <span className="pulse" aria-hidden="true" />
          {copy.title}
        </span>
        <span className="trace-note">{copy.note}</span>
      </figcaption>
      <div className="trace-track">
        <ol className="trace-hops">
          {hops.map((hop, index) => (
            <li key={hop} data-on={!armed || reached >= index || undefined}>
              <span className="trace-name">{copy.hops[hop]}</span>
              <span className="trace-meta">{meta[hop] ?? "–"}</span>
            </li>
          ))}
        </ol>
        <span className="trace-packet" aria-hidden="true" />
      </div>
      <div className="trace-waterfall" aria-hidden="true">
        {phases.map((metric) => (
          <span
            key={metric.key}
            data-phase={metric.key}
            data-on={!armed || metric.on || undefined}
            style={{ "--share": (metric.ms ?? 0) / total } as React.CSSProperties}
          />
        ))}
      </div>
      <dl className="trace-metrics">
        {metrics.map((metric) => (
          <div key={metric.key} data-phase={metric.key} data-on={!armed || metric.on || undefined}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
