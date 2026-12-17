"use client";

import { useEffect, useState } from "react";
import styles from "./update-monitor.module.css";

const DAY = 86400000;

// Computed in the browser so the day count stays current between deploys.
export function RolloutProgress({ start, expectedDays }: { start: string; expectedDays: number | null }) {
  const [day, setDay] = useState<number | null>(null);
  useEffect(() => {
    setDay(Math.max(1, Math.floor((Date.now() - Date.parse(start)) / DAY) + 1));
  }, [start]);
  if (day === null) return null;
  if (!expectedDays) return <div className={styles.progress}><p>Day {day} of the rollout</p></div>;
  const length = expectedDays % 7 ? `${expectedDays}-day` : `${expectedDays / 7}-week`;
  const pct = Math.min(100, (day / expectedDays) * 100);
  return (
    <div className={styles.progress}>
      <p>
        {day <= expectedDays ? `Day ${day} of Google's ${length} estimate` : `Day ${day}: past Google's ${length} estimate, not yet marked complete`}
      </p>
      <div className={styles.progressTrack} aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
