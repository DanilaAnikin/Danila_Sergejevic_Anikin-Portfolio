import os from "node:os";
import type { Locale } from "@/content/i18n";
import type { Dictionary, RenderInfo as Machine } from "@/content/types";
import { formatDecimal, formatRenderTime } from "./format";

// "Intel(R) Core(TM) i7-9700T CPU @ 2.00GHz" -> "Intel Core i7-9700T"
function cpuName(model: string) {
  return model
    .replace(/\((R|TM)\)/gi, "")
    .replace(/\s+CPU\b.*$/i, "")
    .replace(/\s+@.*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Reads the machine that renders the page. In production that is the homelab,
 * so the numbers back up the claims made in the Homelab entry.
 */
export function readMachine(locale: Locale): Machine {
  const cpus = os.cpus();
  const { date, time } = formatRenderTime(locale, new Date());

  return {
    date,
    time,
    cpu: cpuName(cpus[0]?.model ?? "unknown CPU"),
    threads: cpus.length,
    // 32 GB of RAM reports as ~31.2 GiB usable; round to the installed size.
    memory: 2 ** Math.round(Math.log2(os.totalmem() / 2 ** 30)),
    load: formatDecimal(locale, os.loadavg()[0]),
  };
}

export function RenderInfo({ machine, dict }: { machine: Machine; dict: Dictionary }) {
  return <p className="render-info">{dict.footer.rendered(machine)}</p>;
}
