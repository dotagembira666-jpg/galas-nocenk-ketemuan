"use client";

import { useEffect, useState } from "react";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

const reunionDate = new Date("2027-01-23T00:00:00+07:00").getTime();

function getTimeLeft(): TimeLeft {
  const distance = Math.max(0, reunionDate - Date.now());
  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units: [string, number][] = [
    ["Hari", time?.days ?? 0],
    ["Jam", time?.hours ?? 0],
    ["Menit", time?.minutes ?? 0],
    ["Detik", time?.seconds ?? 0],
  ];

  return (
    <div className="countdownWrap" aria-label="Hitung mundur menuju reuni 23 Januari 2027">
      <div className="countdownHeading">Menuju Hari Reuni</div>
      <div className="countdownUnits">
        {units.map(([label, value]) => (
          <div className="countdownUnit" key={label}>
            <strong>{String(value).padStart(2, "0")}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
