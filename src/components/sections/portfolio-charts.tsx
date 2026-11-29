"use client";

import { useEffect, useRef, useState } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import charts from "@/data/portfolio-charts.json";
import live from "@/data/portfolio-proof.json";
import styles from "./agency-results-explorer.module.css";

type Month = { ym: string; clicks: number };
type Series = { sector: string; note?: string; months: Month[] };

const ACCENTS = ["#34d399", "#22d3ee", "#a78bfa", "#d79f1e", "#fb7185", "#5b8aef"];

const monthName = (ym: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${ym}-01T12:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
const shortMonth = (ym: string) => monthName(ym, { month: "short", year: "numeric" });
const longMonth = (ym: string) => monthName(ym, { month: "long", year: "numeric" });
const count = (n: number) => n.toLocaleString("en-GB");

// Says what the line shows, including a month that fell.
function takeaway(months: Month[]) {
  const first = months[0];
  const latest = months[months.length - 1];
  const peak = months.reduce((best, m) => (m.clicks > best.clicks ? m : best), first);
  if (peak.ym === latest.ym) {
    return `${count(first.clicks)} clicks in ${longMonth(first.ym)} to ${count(latest.clicks)} in ${longMonth(latest.ym)}. That is the highest month so far.`;
  }
  return `${count(first.clicks)} clicks in ${longMonth(first.ym)} to a peak of ${count(peak.clicks)} in ${longMonth(peak.ym)}. ${longMonth(latest.ym)} had ${count(latest.clicks)}.`;
}

function Tile({ series, accent }: { series: Series; accent: string }) {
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

  const months = series.months;
  const latest = months[months.length - 1];
  const previous = months[months.length - 2];
  const up = latest.clicks >= previous.clicks;

  return (
    <li className={styles.peakTile}>
      <figure className={styles.peakFigure}>
        <h3 className={styles.peakName}>
          <span className={styles.peakDot} style={{ background: accent }} aria-hidden="true" />
          {series.sector}
        </h3>
        <div ref={ref} className={styles.peakFrame}>
          {width ? (
            <PeakChart
              width={width}
              accent={accent}
              data={months.map((m) => m.clicks)}
              labels={months.map((m) => shortMonth(m.ym))}
              value={latest.clicks}
              valueSuffix=""
              title={`Google clicks, ${longMonth(latest.ym)}`}
              caption={`${up ? "Up" : "Down"} from ${count(previous.clicks)} in ${monthName(previous.ym, { month: "long" })}`}
              trend={up ? "up" : "down"}
              updatedText="Google Search Console"
              periods={[]}
              anchor="last"
              zeroBased
              axisLabels={[shortMonth(months[0].ym), shortMonth(latest.ym)]}
              snapToPoints
              formatValue={(v) => `${count(Math.round(v))} clicks`}
              font="var(--font-heading), system-ui, sans-serif"
              className={styles.peakChart}
            />
          ) : (
            <div aria-hidden="true" className={styles.peakHold} />
          )}
        </div>
        <figcaption className={styles.peakCaption}>
          {takeaway(months)}
          {series.note ? ` ${series.note.charAt(0).toUpperCase()}${series.note.slice(1)}.` : ""}
          <span className="sr-only">
            {" "}
            Every month: {months.map((m) => `${longMonth(m.ym)} ${count(m.clicks)}`).join(", ")}.
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

// Monthly Google clicks for sites I own and run, one Peak card each. Every point is a measured month.
export function PortfolioCharts() {
  // The first two refresh weekly with the homepage chart. The rest are a dated snapshot.
  const [first, second] = live.series as Series[];
  const [a, b, ...rest] = charts.series as Series[];
  const series = [first, a, b, second, ...rest];
  return (
    <ul className={styles.peakGrid}>
      {series.map((s, i) => (
        <Tile key={s.sector} series={s} accent={ACCENTS[i % ACCENTS.length]} />
      ))}
    </ul>
  );
}
