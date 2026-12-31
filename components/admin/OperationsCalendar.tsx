"use client";

import { useMemo, useState } from "react";

type OperationsCalendarRow = {
  id: string;
  date: string;
  start_time: string | null;
  end_time: string | null;
  task_type: string;
  location: string | null;
  status: string;
};

type CalendarMode = "day" | "week" | "month";

const calendarLabels: Record<CalendarMode, string> = {
  day: "اليوم",
  week: "أسبوع",
  month: "شهر",
};

function riyadhDateKey(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getCalendarRange(todayKey: string, mode: CalendarMode) {
  // Use UTC date arithmetic on a noon-UTC anchor so the YYYY-MM-DD keys
  // remain stable regardless of the browser device's local timezone.
  const start = new Date(`${todayKey}T12:00:00Z`);
  if (mode === "week") start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  if (mode === "month") start.setUTCDate(1);

  const end = new Date(start);
  if (mode === "day") end.setUTCDate(end.getUTCDate() + 1);
  if (mode === "week") end.setUTCDate(end.getUTCDate() + 7);
  if (mode === "month") end.setUTCMonth(end.getUTCMonth() + 1);

  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10),
  };
}

export function OperationsCalendar({ rows }: { rows: OperationsCalendarRow[] }) {
  const ar = typeof document !== "undefined" && document.cookie.includes("he_locale=ar");
  const [mode, setMode] = useState<CalendarMode>("week");
  const todayKey = riyadhDateKey();
  const { start, end } = getCalendarRange(todayKey, mode);
  const visible = useMemo(
    () => rows.filter((row) => row.date >= start && row.date < end),
    [rows, start, end],
  );

  return (
    <div className="card mt-6 p-5">
      <div className="mb-5 flex gap-2">
        {(["day", "week", "month"] as const).map((value) => (
          <button
            key={value}
            onClick={() => setMode(value)}
            className={"btn " + (mode === value ? "btn-primary" : "btn-outline")}
          >
            {ar ? calendarLabels[value] : value}
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        {visible.length ? visible.map((row) => (
          <div key={row.id} className="flex flex-wrap justify-between gap-4 border border-forest/10 p-4">
            <div>
              <b>{row.date}</b>
              <span className="ml-3 text-forest/60">
                {row.start_time || ""}{row.end_time ? " – " + row.end_time : ""}
              </span>
              <div className="mt-1 font-semibold">{row.task_type}</div>
            </div>
            <div className="text-sm text-forest/55">
              {row.location || (ar ? "بدون موقع" : "No location")} · {row.status}
            </div>
          </div>
        )) : (
          <p className="text-sm text-forest/45">
            {ar ? "لا توجد مهام في هذه الفترة." : "No tasks in this period."}
          </p>
        )}
      </div>
    </div>
  );
}
