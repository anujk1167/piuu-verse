"use client";

import { useEffect, useState } from "react";
import type { Visits } from "@/lib/visits";

export default function VisitCounter() {
  const [visits, setVisits] = useState<Visits | null>(null);

  useEffect(() => {
    fetch("/api/visits", { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then(setVisits)
      .catch(() => {}); // The counter is optional: stay hidden if it fails.
  }, []);

  if (!visits?.since) return null;

  const since = new Date(`${visits.since}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
  return (
    <p className="tabular-nums">
      <span className="text-fg">{visits.total.toLocaleString("en-IN")}</span> {visits.total === 1 ? "visit" : "visits"} since {since}
    </p>
  );
}
