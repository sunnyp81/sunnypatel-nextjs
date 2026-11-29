"use client";

import { useEffect, useRef, useState } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import { AGENCY_SITES, AGENCY_TOTALS } from "@/data/agency-results";
import styles from "./agency-results-explorer.module.css";

const SHORT: Record<string, string> = {
  organic: "Organic visits",
  clicks: "Google clicks",
  ai: "AI visits",
  page1: "Page one terms",
  top3: "Top three terms",
  impressions: "Impressions",
  bing: "Bing clicks",
};

// Brand blue and gold first, then three supporting hues so each chart reads as its own site.
const ACCENTS = ["#d79f1e", "#5b8aef", "#34d399", "#a78bfa", "#22d3ee", "#fb7185"];

type Series = {
  key: string;
  measure: string;
  before: number;
  after: number;
  beforeText: string;
  afterText: string;
  from: string;
  to: string;
  source: string;
  times: string;
};

const count = (n: number) => n.toLocaleString("en-GB");
const GA4 = ["ai", "organic"];

const totals: Series[] = AGENCY_TOTALS.map((t) => ({
  key: t.key,
  measure: t.label,
  before: t.before,
  after: t.after,
  beforeText: count(t.before),
  afterText: count(t.after),
  from: GA4.includes(t.key) ? "May to Oct 2024" : "Jul to Sep 2025",
  to: GA4.includes(t.key) ? "May to Oct 2026" : "Jul to Sep 2026",
  source: GA4.includes(t.key) ? "Google Analytics 4" : "Search Console",
  times: "",
}));

const tiles = [
  { name: "All 16 sites together", lead: "ai", series: totals, note: "The totals cover the sites where the measure grew. A few sites use shorter windows." },
  ...AGENCY_SITES.filter((s) => s.lead).map((s) => ({
    name: s.sector,
    lead: s.lead,
    series: s.lines.filter((l) => SHORT[l.key]) as Series[],
    note: "The numbers are rounded.",
  })),
];

function PeakTile({ name, lead, series, note, accent }: { name: string; lead: string; series: Series[]; note: string; accent: string }) {
  const [key, setKey] = useState(lead);
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(240, Math.min(360, Math.floor(el.clientWidth / 10) * 10)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const line = series.find((l) => l.key === key) ?? series[0];

  return (
    <li className={styles.peakTile}>
      <figure className={styles.peakFigure}>
        <h4 className={styles.peakName}>
          <span className={styles.peakDot} style={{ background: accent }} aria-hidden="true" />
          {name}
        </h4>
        <div ref={ref} className={styles.peakFrame}>
          {width ? (
            <PeakChart
              width={width}
              accent={accent}
              data={[line.before, line.after]}
              labels={[line.from, line.to]}
              value={line.after}
              valueSuffix=""
              title={`${SHORT[line.key]}, ${line.to}`}
              caption={`Up from ${line.beforeText} in ${line.from}`}
              trend="up"
              updatedText={line.source}
              periods={series.map((l) => SHORT[l.key])}
              period={SHORT[line.key]}
              onPeriodChange={(p) => {
                const next = series.find((l) => SHORT[l.key] === p);
                if (next) setKey(next.key);
              }}
              periodLabel={`Measure for ${name}`}
              anchor="last"
              zeroBased
              axisLabels={[line.from, line.to]}
              snapToPoints
              formatValue={(v) => count(Math.round(v))}
              font="var(--font-heading), system-ui, sans-serif"
              className={styles.peakChart}
            />
          ) : (
            <div aria-hidden="true" className={styles.peakHold} />
          )}
        </div>
        <figcaption className={styles.peakCaption}>
          {line.measure}: {line.beforeText} in {line.from} to {line.afterText} in {line.to}.
          {line.times ? ` That is ${line.times} times the starting number.` : ""} The line joins two measured periods. {note}
        </figcaption>
      </figure>
    </li>
  );
}

// The same Peak card as the weekly clicks chart above, one per result, each in its own colour.
// Every line has two measured periods, so each chart joins two real points and nothing in between.
export function AgencyResultsPeak() {
  return (
    <div className={styles.peak}>
      <h3 className={styles.heading}>The biggest wins on a chart</h3>
      <p className={styles.help}>Each chart draws one result. Use the switch on a chart to change the measure.</p>
      <ul className={styles.peakGrid}>
        {tiles.map((t, i) => (
          <PeakTile key={t.name} {...t} accent={ACCENTS[i % ACCENTS.length]} />
        ))}
      </ul>
    </div>
  );
}
