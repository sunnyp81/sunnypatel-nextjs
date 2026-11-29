"use client";

import { useEffect, useRef, useState } from "react";
import { PeakChart } from "@/components/ui/peak-chart";
import { AGENCY_SITES } from "@/data/agency-results";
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

const count = (n: number) => n.toLocaleString("en-GB");
const featured = AGENCY_SITES.filter((s) => s.lead).map((s) => ({
  ...s,
  lines: s.lines.filter((l) => SHORT[l.key]),
}));

// The same Peak card as the weekly clicks chart above, drawn for the strongest agency results.
// Each line has two measured periods, so the chart joins two real points and nothing in between.
export function AgencyResultsPeak() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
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

  const site = featured[active];
  const key = picked[site.sector] ?? site.lead;
  const line = site.lines.find((l) => l.key === key) ?? site.lines[0];
  const periods = site.lines.map((l) => SHORT[l.key]);

  return (
    <div className={styles.peak}>
      <div className={styles.peakPick}>
        <h3 className={styles.heading}>The biggest wins on a chart</h3>
        <p className={styles.help}>Pick a site to draw its line. Change the measure on the chart.</p>
        <ul className={styles.peakList}>
          {featured.map((s, i) => {
            const lead = s.lines.find((l) => l.key === (picked[s.sector] ?? s.lead)) ?? s.lines[0];
            const selected = i === active;
            return (
              <li key={s.sector}>
                <button type="button" className={styles.peakSite} aria-pressed={selected} onClick={() => setActive(i)}>
                  <span className={styles.peakSiteHead}>
                    <span className={styles.peakSector}>{s.sector}</span>
                    <span className={styles.peakShow}>{selected ? "Showing" : "Show"}</span>
                  </span>
                  <span className={styles.peakValue}>
                    <span className={styles.from}>{lead.beforeText}</span>
                    <span className={styles.to}> to </span>
                    <span className={styles.after}>{lead.afterText}</span>
                  </span>
                  <span className={styles.peakMeasure}>
                    {lead.measure}
                    {lead.times ? `: ${lead.times} times the starting number` : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <figure className={styles.peakFigure}>
        <div ref={ref} className={styles.peakFrame}>
          {width ? (
            <PeakChart
              width={width}
              accent="#5b8aef"
              data={[line.before, line.after]}
              labels={[line.from, line.to]}
              value={line.after}
              valueSuffix=""
              title={`${SHORT[line.key]}, ${line.to}`}
              caption={`Up from ${line.beforeText} in ${line.from}`}
              trend="up"
              updatedText={line.source}
              periods={periods}
              period={SHORT[line.key]}
              onPeriodChange={(p) => {
                const next = site.lines.find((l) => SHORT[l.key] === p);
                if (next) setPicked((prev) => ({ ...prev, [site.sector]: next.key }));
              }}
              periodLabel="Measure"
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
          {site.sector}. {line.measure}: {line.beforeText} in {line.from} to {line.afterText} in {line.to}. The line joins two measured periods. The numbers are rounded.
        </figcaption>
      </figure>
    </div>
  );
}
