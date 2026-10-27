type Position = { id: string; label: string; start: string; end?: string };

// "2025-04" -> months since year 0, so ranges can be compared and subtracted.
const monthIndex = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
};

/**
 * The same positions as the list below it, drawn on a shared time axis so the
 * overlaps are visible. It repeats the list, so assistive technology skips it.
 */
export function CareerChart({ positions, now, present }: { positions: Position[]; now: Date; present: string }) {
  const current = now.getUTCFullYear() * 12 + now.getUTCMonth();
  const first = Math.min(...positions.map((position) => monthIndex(position.start)));
  const span = current + 1 - first;
  const at = (index: number) => (index - first) / span;

  const years: number[] = [];
  for (let year = Math.ceil(first / 12); year * 12 <= current; year += 1) years.push(year);

  return (
    <div className="career" aria-hidden="true">
      <div className="career-axis">
        {years.map((year) => (
          <span key={year} style={{ "--x": at(year * 12) } as React.CSSProperties}>
            {year}
          </span>
        ))}
      </div>
      <ol>
        {[...positions].reverse().map((position, index) => {
          const start = monthIndex(position.start);
          const end = position.end ? monthIndex(position.end) + 1 : current + 1;

          return (
            <li
              key={position.id}
              data-current={position.end ? undefined : ""}
              data-late={at(start) > 0.5 ? "" : undefined}
              style={{ "--from": at(start), "--to": at(end), "--n": index } as React.CSSProperties}
            >
              <span className="career-label">
                {position.label}
                {position.end ? null : <span className="career-present"> {present}</span>}
              </span>
              <span className="career-bar" />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
