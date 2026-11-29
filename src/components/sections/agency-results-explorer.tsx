"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GlowCard } from "@/components/ui/glow-card";
import { AGENCY_SITES, AGENCY_TOTALS, type AgencySite } from "@/data/agency-results";
import { AgencyResultsPeak } from "./agency-results-peak";
import styles from "./agency-results-explorer.module.css";

const count = (n: number) => n.toLocaleString("en-GB");

// AI visits started near zero, so that view ranks by the latest count instead of the size of the change.
function rank(site: AgencySite, key: string) {
  const line = site.lines.find((l) => l.key === key);
  if (!line) return -1;
  return key === "ai" || line.before === 0 ? line.after : line.after / line.before;
}

function share(before: number, after: number) {
  return `${Math.max(2, Math.min(100, Math.round((before / after) * 100)))}%`;
}

export function AgencyResultsExplorer() {
  const [lens, setLens] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Tubes light up as each card scrolls into view. Without JavaScript they render fully lit.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-site]"));
    const below = cards.filter((c) => c.getBoundingClientRect().top > window.innerHeight);
    below.forEach((c) => c.setAttribute("data-wait", ""));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.removeAttribute("data-wait");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    below.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const active = AGENCY_TOTALS.find((t) => t.key === lens) ?? null;
  const sites = useMemo(() => {
    if (!lens) return AGENCY_SITES;
    return [...AGENCY_SITES].sort((a, b) => rank(b, lens) - rank(a, lens));
  }, [lens]);
  const listed = lens ? AGENCY_SITES.filter((s) => s.lines.some((l) => l.key === lens)).length : AGENCY_SITES.length;

  return (
    <div ref={root}>
      <AgencyResultsPeak />

      <h3 className={styles.heading}>The totals across all 16 sites</h3>
      <p id="agency-lens-help" className={styles.help}>
        Pick a measure to bring the sites where it grew to the top.
      </p>
      <div className={styles.totals} role="group" aria-describedby="agency-lens-help">
        {AGENCY_TOTALS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={styles.total}
            aria-pressed={lens === t.key}
            onClick={() => setLens(lens === t.key ? null : t.key)}
          >
            <span className={styles.totalValue}>
              <span className={styles.from}>{count(t.before)}</span>
              <span className={styles.to}> to </span>
              <span className={styles.after}>{count(t.after)}</span>
            </span>
            <span className={styles.totalLabel}>
              {t.label}, {t.sites}
            </span>
            <span className={styles.totalWindow}>{t.window}</span>
          </button>
        ))}
      </div>

      <div className={styles.bar}>
        <p className={styles.status} role="status">
          {active
            ? `${active.label}: ${listed} of ${AGENCY_SITES.length} cards list it. Those cards come first.`
            : `All ${AGENCY_SITES.length} sites in the order I list them.`}
        </p>
        {active && (
          <button type="button" className={styles.reset} onClick={() => setLens(null)}>
            Show all measures
          </button>
        )}
      </div>

      <p className={styles.legend}>
        <span className={styles.keyBefore} aria-hidden="true" /> Blue marks the starting number.
        <span className={styles.keyAfter} aria-hidden="true" /> Gold marks the latest number.
      </p>

      <h3 id="agency-results-sites" className={styles.heading}>
        All 16 sites, one by one
      </h3>
      <p className={styles.intro}>
        Each card lists every measure that rose by 5% or more on that site.
      </p>

      <ul className={styles.sites}>
        {sites.map((site) => {
          const has = !lens || site.lines.some((l) => l.key === lens);
          return (
            <li key={site.sector} data-site data-off={has ? undefined : ""} className={styles.site}>
              <GlowCard className={styles.shell}>
                <article className={styles.card}>
                  <header className={styles.cardHead}>
                    <h4 className={styles.sector}>{site.sector}</h4>
                    <p className={styles.tally}>
                      {site.lines.length} {site.lines.length === 1 ? "measure" : "measures"} grew
                    </p>
                  </header>
                  {!has && active && <p className={styles.absent}>{active.label} did not grow by 5% or more here.</p>}
                  <ul className={styles.lines}>
                    {site.lines.map((line) => (
                      <li key={line.key} className={styles.line} data-on={lens === line.key ? "" : undefined}>
                        <span className={styles.measure}>{line.measure}</span>
                        <span className={styles.value}>
                          <span className={styles.from}>{line.beforeText}</span>
                          <span className={styles.to}> to </span>
                          <span className={styles.after}>{line.afterText}</span>
                          {line.times && <span className={styles.times}>{line.times} times</span>}
                        </span>
                        <span className={styles.track} aria-hidden="true" style={{ "--from": share(line.before, line.after) } as React.CSSProperties}>
                          <span className={styles.tube} />
                          <span className={styles.start} />
                        </span>
                        <span className={styles.window}>{line.window}</span>
                      </li>
                    ))}
                  </ul>
                  {site.note && <p className={styles.note}>{site.note}</p>}
                </article>
              </GlowCard>
            </li>
          );
        })}
      </ul>

      <h3 id="agency-results-method" className={styles.heading} style={{ marginTop: "2.25rem" }}>
        How to read these numbers
      </h3>
      <ul className={styles.method}>
        <li>Each total adds up only the sites where that measure grew. Each total shows the number of sites.</li>
        <li>Several sites fell on clicks or organic visits over the same period. Those cards say so.</li>
        <li>AI assistant visits started near zero in 2024. The page shows counts instead of a percentage.</li>
        <li>A few sites have shorter windows because tracking started later or the contract ended.</li>
        <li>Per-site numbers are rounded to the nearest ten, hundred or thousand. The times figure uses the exact numbers.</li>
        <li>All website visits include paid, social and direct traffic. SEO does not take the credit for those alone.</li>
        <li>Page one counts include many low-volume search terms. Clicks are the stronger evidence.</li>
      </ul>
    </div>
  );
}
