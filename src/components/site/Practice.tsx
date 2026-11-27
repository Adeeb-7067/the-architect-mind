import { useRef } from "react";
import studio from "@/assets/studio-table.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

const CAPABILITIES = [
  {
    n: "01",
    title: "Private residences",
    body: "Whole-home interior architecture — plan, joinery, light and furniture designed as one instrument.",
  },
  {
    n: "02",
    title: "Hospitality",
    body: "Hotels, restaurants and members' rooms where atmosphere has to survive a thousand guests.",
  },
  {
    n: "03",
    title: "Workplace & retail",
    body: "Quiet, durable interiors for brands that would rather be felt than announced.",
  },
  {
    n: "04",
    title: "Furniture & objects",
    body: "Bespoke pieces made with our workshops in oak, stone, bronze and lime plaster.",
  },
];

const FIGURES = [
  { v: "12", l: "YEARS IN PRACTICE" },
  { v: "48", l: "COMPLETED INTERIORS" },
  { v: "9", l: "COUNTRIES" },
  { v: "2", l: "STUDIOS — MUMBAI, LISBON" },
];

/** Scene II — PRACTICE. Who the studio is, what it makes, and at what scale. */
export function Practice() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.1);

  return (
    <section
      id="practice"
      ref={scene}
      data-tone="light"
      className="relative gutter bg-ivory pb-[18vh] pt-[20vh] text-ink"
      aria-label="The practice"
    >
      <div className="mb-[8vh] flex items-baseline justify-between">
        <span className="caption text-muted-foreground">II — PRACTICE</span>
        <span className="caption text-muted-foreground">EST. 2014</span>
      </div>

      <div className="grid grid-cols-12 gap-x-4 gap-y-12">
        <h2 className="display col-span-12 max-w-[18ch] t-statement md:col-span-7">
          We design interiors the way an architect designs a building — from the
          light inward.
        </h2>
        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <p className="body-copy text-muted-foreground">
            Atelier Nocte is an interior architecture studio working between
            Mumbai and Lisbon. We take on a small number of projects each year
            and stay on them from the first survey to the last hinge — drawings,
            joinery, lighting design, material sourcing and site supervision
            held by one team.
          </p>
          <p className="body-copy mt-5 text-muted-foreground">
            Our work is quiet, tactile and built to age well. We are usually
            engaged for eighteen months to three years.
          </p>
        </div>
      </div>

      <div
        className="mt-[12vh] overflow-hidden"
        style={{
          clipPath: `inset(0 ${(1 - mapRange(p, 0.1, 0.55)) * 40}% 0 0)`,
        }}
      >
        <img
          src={studio}
          alt="The studio table with drawings and material samples"
          loading="lazy"
          width={1536}
          height={1024}
          className="w-full object-cover"
          style={{
            aspectRatio: "16 / 7",
            transform: `scale(${1.06 - mapRange(p, 0.1, 0.7) * 0.06})`,
          }}
        />
      </div>

      <ul className="mt-[12vh] grid grid-cols-12 gap-x-4 gap-y-10 border-t border-line pt-10">
        {CAPABILITIES.map((c) => (
          <li key={c.n} className="col-span-12 sm:col-span-6 lg:col-span-3">
            <span className="caption text-muted-foreground">{c.n}</span>
            <h3 className="display mt-4 t-title">{c.title}</h3>
            <p className="body-copy mt-3 max-w-[34ch] text-muted-foreground">
              {c.body}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-[12vh] grid grid-cols-2 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
        {FIGURES.map((f) => (
          <div key={f.l}>
            <dt className="display t-title tabular-nums">{f.v}</dt>
            <dd className="caption mt-2 text-muted-foreground">{f.l}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
