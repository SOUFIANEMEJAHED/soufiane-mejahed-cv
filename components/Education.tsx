"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const formations = [
  {
    school: "Epitech — École de l'excellence informatique",
    degree: "Master — Software Architecture AI/DATA",
    period: "2020 — 2023",
    location: "Paris, France",
    details: [
      "Spécialisation architecture logicielle orientée IA/Data.",
      "Projets en équipe sur cycles courts, méthodologie agile intensive.",
      "Fondations en systèmes distribués, cloud et pipelines de données.",
    ],
  },
  {
    school: "Aix-Marseille Université",
    degree: "Licence professionnelle — Agile : de l'analyse au déploiement multi-supports",
    period: "2019 — 2020",
    location: "Aix-en-Provence, France",
    details: [
      "Analyse des besoins, conception et déploiement d'applications multi-supports.",
      "Pratique des méthodes agiles (Scrum) sur projets réels.",
    ],
  },
  {
    school: "École Supérieure de Technologie de Fès",
    degree: "DUT — Statistique et informatique décisionnelle",
    period: "2016 — 2018",
    location: "Fès, Maroc",
    details: [
      "Bases de statistique appliquée et informatique décisionnelle (BI).",
      "Premiers projets de traitement et analyse de données.",
    ],
  },
];

export default function Education() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="formation" className="border-b border-line bg-surface/40">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-muted mb-2"># node: education</p>
        <h2 className="font-mono text-2xl sm:text-3xl font-bold mb-10">
          Formation
        </h2>

        <ul className="space-y-4">
          {formations.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={f.school} className="border-l-2 border-line pl-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-left group"
                >
                  <div>
                    <p className="font-semibold group-hover:text-mint transition">
                      {f.degree}
                    </p>
                    <p className="text-sm text-muted">
                      {f.school} — {f.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-muted whitespace-nowrap">
                    {f.period}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180 text-mint" : ""
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`transition-all overflow-hidden ${
                    isOpen ? "max-h-[500px] mt-3" : "max-h-0"
                  }`}
                >
                  <ul className="space-y-1.5 pb-2 text-sm text-muted">
                    {f.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="text-mint mt-1">▸</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}