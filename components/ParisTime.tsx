"use client";
import { useEffect, useState } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" }).format(new Date());

export default function ParisTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{time ? `${time} à Paris, France` : "Paris, France"}</span>;
}
