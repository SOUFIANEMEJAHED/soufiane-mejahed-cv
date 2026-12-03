import { ArrowRight, ArrowUpRight, Bot, FileCheck2, GraduationCap } from "lucide-react";
import ParisTime from "@/components/ParisTime";

const EMAIL = "mailto:mejahedsoufiane@gmail.com";
const LINKEDIN = "https://linkedin.com/in/soufiane-mejahed";

/* ---------- petits éléments ---------- */

function B({ children }: { children: React.ReactNode }) {
  return <span className="text-strong font-medium">{children}</span>;
}

function InlineLink({ href, icon, children }: { href: string; icon?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-strong font-medium underline decoration-line underline-offset-4 hover:decoration-strong transition-colors whitespace-nowrap"
    >
      {icon && (
        <img src={icon} alt="" className="inline-block w-[18px] h-[18px] rounded-[5px] mr-1.5 -mt-0.5 align-middle" />
      )}
      {children}
    </a>
  );
}

function Tile({ img, letter, icon: Icon, light }: { img?: string; letter?: string; icon?: React.ElementType; light?: boolean }) {
  const base = "w-9 h-9 shrink-0 rounded-[9px] grid place-items-center overflow-hidden";
  if (img) return <img src={img} alt="" className={base} />;
  if (Icon)
    return (
      <span className={`${base} bg-chip border border-line text-muted`}>
        <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
      </span>
    );
  return (
    <span className={`${base} ${light ? "bg-[#F2F2F2] text-[#111]" : "bg-chip border border-line text-strong"} text-[13px] font-semibold tracking-tight`}>
      {letter}
    </span>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="text-[12.5px] leading-none text-strong/90 bg-chip border border-line rounded-full px-2.5 py-1.5">
          {t}
        </span>
      ))}
    </div>
  );
}

type Item = {
  tile: React.ReactNode;
  title: string;
  subtitle: string;
  right?: { label: string; href?: string };
  text: string;
  chips?: string[];
};

function Row({ tile, title, subtitle, right, text, chips }: Item) {
  return (
    <li className="flex gap-3">
      {tile}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-strong font-medium leading-6">{title}</h3>
          {right &&
            (right.href ? (
              <a
                href={right.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-muted hover:text-strong transition-colors whitespace-nowrap inline-flex items-center gap-0.5"
              >
                {right.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-[14px] text-muted whitespace-nowrap">{right.label}</span>
            ))}
        </div>
        <p className="text-[14px] text-muted leading-5">{subtitle}</p>
        <p className="mt-1.5 text-[15px] leading-relaxed">{text}</p>
        {chips && <Chips items={chips} />}
      </div>
    </li>
  );
}

function Section({ id, title, items }: { id: string; title: string; items: Item[] }) {
  return (
    <section id={id} className="mt-20">
      <h2 className="text-strong font-medium mb-6">{title}</h2>
      <ul className="space-y-8">
        {items.map((it) => (
          <Row key={it.title} {...it} />
        ))}
      </ul>
    </section>
  );
}

/* ---------- contenu ---------- */

const built: Item[] = [
  {
    tile: <Tile img="/icons/plein-du-jour.png" />,
    title: "Plein du Jour",
    subtitle: "App iOS et web",
    right: { label: "pleindujour.fr", href: "https://pleindujour.fr" },
    text: "La station la moins chère autour de soi, à partir du flux officiel des prix des carburants. Gratuite, sans publicité et sans compte, avec une page de prix pour 462 villes de France.",
    chips: ["Flutter", "Open data", "Vercel Functions"],
  },
  {
    tile: <Tile img="/icons/pret-civique.svg" />,
    title: "Prêt Civique",
    subtitle: "App web et mobile",
    right: { label: "pret-civique.fr", href: "https://pret-civique.fr" },
    text: "Un entraînement gratuit à l'examen civique : 110 questions réparties en 5 thèmes, expliquées en français, en arabe et en anglais.",
    chips: ["Flutter", "Supabase"],
  },
  {
    tile: <Tile img="/icons/prefecto.svg" />,
    title: "Préfecto",
    subtitle: "Pipeline de données",
    right: { label: "delais-prefecture.fr", href: "https://delais-prefecture.fr" },
    text: "Les délais réels des titres de séjour par préfecture, calculés à partir de témoignages anonymes. Une médiane n'est publiée qu'à partir de 10 réponses.",
    chips: ["Python", "Next.js", "Tally"],
  },
  {
    tile: <Tile icon={FileCheck2} />,
    title: "JuriScan",
    subtitle: "Extension Chrome, agent IA",
    text: "Un agent Claude avec tool use qui contrôle les mentions obligatoires d'une facture, lui attribue un score de conformité de 0 à 100 et relance par e-mail quand il manque quelque chose.",
    chips: ["TypeScript", "Claude API", "Supabase", "LangSmith"],
  },
  {
    tile: <Tile icon={Bot} />,
    title: "ProspectAI",
    subtitle: "Système multi-agents",
    text: "Prospection B2B autonome : un agent superviseur répartit le travail entre un chercheur, un analyste et un rédacteur, avec les réponses en streaming et chaque étape tracée.",
    chips: ["Multi-agents", "SSE", "LangSmith"],
  },
];

const work: Item[] = [
  {
    tile: <Tile letter="x" light />,
    title: "xpln.ai",
    subtitle: "Software Engineer",
    right: { label: "2023 à aujourd'hui" },
    text: "Pipelines Airflow sur GCP qui consolident chaque jour les campagnes DV360, Meta et Pinterest dans BigQuery. SQL avancé pour les tableaux de bord Looker Studio, APIs Python, Cloud Functions et CI/CD. Aussi une extension Chrome de debug et une app Android d'eye tracking.",
    chips: ["Airflow", "BigQuery", "GCP", "Python"],
  },
  {
    tile: <Tile letter="A" light />,
    title: "ANAPIX Medical",
    subtitle: "Ingénieur logiciel full stack",
    right: { label: "2020 à 2022" },
    text: "Applications web médicales, du backend à l'interface, avec l'intégration de systèmes tiers pour l'échange de données de santé dans un cadre réglementé.",
    chips: ["Java", "Spring Boot", "Angular"],
  },
];

const education: Item[] = [
  {
    tile: <Tile letter="E" light />,
    title: "Epitech",
    subtitle: "Master, Software Architecture AI / Data",
    right: { label: "2023" },
    text: "Architecture logicielle orientée IA et données, systèmes distribués, cloud. Projets en équipe sur des cycles courts.",
  },
  {
    tile: <Tile icon={GraduationCap} />,
    title: "Aix-Marseille Université",
    subtitle: "Licence professionnelle, méthodes agiles",
    right: { label: "2020" },
    text: "De l'analyse des besoins au déploiement d'applications multi-supports, en Scrum sur des projets réels.",
  },
  {
    tile: <Tile icon={GraduationCap} />,
    title: "EST Fès",
    subtitle: "DUT, statistique et informatique décisionnelle",
    right: { label: "2018" },
    text: "Statistique appliquée et informatique décisionnelle : mes premiers projets d'analyse de données.",
  },
];

/* ---------- page ---------- */

export default function Home() {
  return (
    <main className="px-4 sm:px-6">
      <div className="pt-6 flex justify-center">
        <a
          href="https://pleindujour.fr"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#1B2A4A] border border-[#2B4A86] pl-1 pr-3 py-1 text-[13px] text-[#CFE0FF] hover:border-[#4A75C4] transition-colors max-w-full"
        >
          <span className="rounded-full bg-[#0E1626] px-2 py-0.5 text-[12px] font-medium text-white">Nouveau</span>
          <span className="truncate">Plein du Jour, le carburant le moins cher sans pub</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="mx-auto max-w-[644px] pt-14 pb-12">
        <header className="flex items-center gap-3">
          <img src="/avatar.jpg" alt="Soufiane Mejahed" className="w-11 h-11 rounded-full object-cover" />
          <div className="leading-tight">
            <h1 className="text-strong font-medium text-[17px]">Soufiane Mejahed</h1>
            <p className="text-muted text-[16px]">Ingénieur logiciel, data et IA</p>
          </div>
        </header>

        <div className="mt-8 space-y-5 text-[16.5px] leading-[1.6]">
          <p>
            Je suis ingénieur logiciel à Paris. Depuis <B>2023</B>, chez <B>xpln.ai</B>, je construis les{" "}
            <B>pipelines de données</B> qui consolident chaque jour les campagnes publicitaires de <B>DV360</B>,{" "}
            <B>Meta</B> et <B>Pinterest</B> dans BigQuery.
          </p>
          <p>
            Avant ça, j'ai passé <B>2 ans</B> chez <B>ANAPIX Medical</B> à développer des applications web médicales en
            Java et Angular.
          </p>
          <p>
            Je construis aussi mes propres produits, gratuits et sans publicité :{" "}
            <InlineLink href="https://pleindujour.fr" icon="/icons/plein-du-jour.png">Plein du Jour</InlineLink>, les prix
            des carburants dans <B>462 villes</B> à partir des données officielles,{" "}
            <InlineLink href="https://pret-civique.fr" icon="/icons/pret-civique.svg">Prêt Civique</InlineLink>, pour
            préparer l'examen civique en <B>3 langues</B>, et{" "}
            <InlineLink href="https://delais-prefecture.fr" icon="/icons/prefecto.svg">Préfecto</InlineLink>, les vrais
            délais des titres de séjour par préfecture.
          </p>
          <p>
            Côté IA, je conçois des <B>agents</B> avec tool use et des systèmes <B>multi-agents</B>, avec Claude, MCP et
            LangSmith.
          </p>
          <p>
            Vous pouvez m'écrire par{" "}
            <a href={EMAIL} className="text-strong underline decoration-line underline-offset-4 hover:decoration-strong">
              e-mail
            </a>{" "}
            ou me retrouver sur{" "}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="text-strong underline decoration-line underline-offset-4 hover:decoration-strong"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>

        <Section id="projets" title="Ce que j'ai construit" items={built} />
        <Section id="experience" title="Expérience" items={work} />
        <Section id="formation" title="Formation" items={education} />

        <footer className="mt-24 flex items-center justify-between gap-4 text-[14px] text-muted">
          <ParisTime />
          <nav className="flex gap-4">
            <a href={EMAIL} className="underline decoration-line underline-offset-4 hover:text-strong">
              E-mail
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-strong"
            >
              LinkedIn
            </a>
          </nav>
        </footer>
      </div>
    </main>
  );
}
