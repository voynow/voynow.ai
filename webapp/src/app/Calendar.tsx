"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Day = { date: string; count: number; level: number };
const shades = ["#303036", "#22463d", "#2b7059", "#399d79", "#5acba1"];
const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function Calendar({ days }: { days: Day[] }) {
  const router = useRouter();
  const [tip, setTip] = useState<{ text: string; x: number; y: number }>();
  useEffect(() => {
    const timer = setInterval(() => router.refresh(), 900_000);
    return () => clearInterval(timer);
  }, [router]);

  function showDay(cell: HTMLElement, text: string) {
    setTip({ text, x: cell.offsetLeft + cell.offsetWidth / 2, y: cell.offsetTop - 7 });
  }

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, 1fr)` };

  return (
    <section className="activity" aria-label="GitHub activity">
      <div className="meta">
        <a href="https://github.com/voynow">GitHub ↗</a>
        <span>{total.toLocaleString("en-US")} contributions in the last year</span>
      </div>
      <div className="months" style={columns} aria-hidden="true">
        {days.map(({ date }, i) => {
          const d = new Date(date);
          const week = (offset + i) / 7;
          if (!Number.isInteger(week) || d.getUTCDate() > 7 || week > weeks - 2) return null;
          return <span key={date} style={{ gridColumn: week >= weeks - 3 ? "-4 / -1" : week + 1 }}>{month.format(d)}</span>;
        })}
      </div>
      <div className="cells" style={columns} onPointerLeave={() => setTip(undefined)}>
        {days.map(({ date, count, level }, i) => {
          const text = `${count} contribution${count === 1 ? "" : "s"} · ${fullDate.format(new Date(date))}`;
          return (
            <i key={date} role="img" aria-label={text}
              style={{ background: shades[level], gridRow: i === 0 ? offset + 1 : undefined }}
              onPointerEnter={(event) => showDay(event.currentTarget, text)}
              onClick={(event) => showDay(event.currentTarget, text)} />
          );
        })}
      </div>
      {tip && <span className="tip" aria-hidden="true" style={{ left: `clamp(110px, ${tip.x}px, 100% - 110px)`, top: tip.y }}>{tip.text}</span>}
    </section>
  );
}
