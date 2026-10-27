"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(false), 1600);
    return () => clearTimeout(timer);
  }, [done]);

  return (
    <button
      type="button"
      className="copy-button"
      data-done={done || undefined}
      onClick={() => navigator.clipboard.writeText(email).then(() => setDone(true))}
    >
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
