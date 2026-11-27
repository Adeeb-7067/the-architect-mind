import { useEffect, useState } from "react";
import project01 from "@/assets/project-01.jpg";
import project02 from "@/assets/project-02.jpg";
import project03 from "@/assets/project-03.jpg";
import drawing from "@/assets/drawing-plan.jpg";
import stone from "@/assets/mat-stone.jpg";
import oak from "@/assets/mat-oak.jpg";
import bronze from "@/assets/mat-bronze.jpg";
import project04 from "@/assets/project-04.jpg";
import plaster from "@/assets/mat-plaster.jpg";

export type Project = {
  id: string;
  index: string;
  title: string;
  type: string;
  place: string;
  year: string;
  cover: string;
  vertical?: boolean;
  sequence: { src: string; caption: string; alt: string }[];
  statement: string;
};

const PROJECTS: Project[] = [
  {
    id: "p1",
    index: "PROJECT 01",
    title: "HOUSE OF QUIET HOURS",
    type: "RESIDENCE",
    place: "MUMBAI",
    year: "2026",
    cover: project01,
    statement: "A single wall, and the day allowed to cross it.",
    sequence: [
      { src: project01, caption: "WIDE SPACE", alt: "Travertine room with a slot of sunlight" },
      { src: stone, caption: "MATERIAL", alt: "Travertine surface detail" },
      { src: drawing, caption: "DRAWING", alt: "Plan and section" },
      { src: project03, caption: "FINAL COMPOSITION", alt: "Pendant light in a dark corner" },
    ],
  },
  {
    id: "p2",
    index: "PROJECT 02",
    title: "SLAT PASSAGE",
    type: "GALLERY HOUSE",
    place: "LISBON",
    year: "2025",
    cover: project02,
    vertical: true,
    statement: "Rhythm as a way of slowing a visitor down.",
    sequence: [
      { src: project02, caption: "WIDE SPACE", alt: "Oak slat corridor" },
      { src: oak, caption: "MATERIAL", alt: "Oak grain detail" },
      { src: drawing, caption: "DRAWING", alt: "Plan and section" },
      { src: project01, caption: "FINAL COMPOSITION", alt: "Travertine room" },
    ],
  },
  {
    id: "p3",
    index: "PROJECT 03",
    title: "EVENING ROOM",
    type: "APARTMENT",
    place: "GOA",
    year: "2024",
    cover: project03,
    statement: "Darkness treated as a material, not an absence.",
    sequence: [
      { src: project03, caption: "WIDE SPACE", alt: "Dark room with pendant light" },
      { src: bronze, caption: "MATERIAL", alt: "Patinated bronze detail" },
      { src: drawing, caption: "DRAWING", alt: "Plan and section" },
      { src: project02, caption: "FINAL COMPOSITION", alt: "Oak corridor" },
    ],
  },
  {
    id: "p4",
    index: "PROJECT 04",
    title: "CASA VERDE LOUNGE",
    type: "HOSPITALITY",
    place: "LISBON",
    year: "2026",
    cover: project04,
    statement: "A hotel room where the light is the only host.",
    sequence: [
      { src: project04, caption: "WIDE SPACE", alt: "Curved plaster lounge lit by a single lamp" },
      { src: plaster, caption: "MATERIAL", alt: "Lime plaster surface detail" },
      { src: drawing, caption: "DRAWING", alt: "Plan and section" },
      { src: project03, caption: "FINAL COMPOSITION", alt: "Dark room with pendant light" },
    ],
  },
];

/** Scene VI — an editorial spatial archive, not a grid. */
export function Archive() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="archive"
      data-tone="light"
      className="relative gutter bg-ivory pb-[20vh] pt-[24vh] text-ink"
      aria-label="Projects"
    >
      <div className="mb-[10vh] flex items-baseline justify-between">
        <span className="caption text-muted-foreground">VIII — ARCHIVE</span>
        <span className="caption text-muted-foreground">2024 — 2026</span>
      </div>

      <div className="relative grid grid-cols-12 gap-x-4 gap-y-[14vh]">
        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            className={
              i === 0
                ? "col-span-12 md:col-span-8 md:col-start-1"
                : i === 1
                  ? "col-span-8 col-start-4 md:col-span-4 md:col-start-8 md:-mt-[26vh]"
                  : i === 2
                    ? "col-span-11 col-start-2 md:col-span-6 md:col-start-4"
                    : "col-span-12 md:col-span-5 md:col-start-8 md:-mt-[18vh]"
            }
          >
            <button
              type="button"
              onClick={() => setOpenId(p.id)}
              data-cursor="VIEW"
              className="group block w-full text-left no-native-cursor"
              aria-label={`Open ${p.title}`}
            >
              <div className="overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.title}
                  loading="lazy"
                  width={p.vertical ? 1024 : 1536}
                  height={p.vertical ? 1536 : 1024}
                  className="w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                  style={{
                    aspectRatio: p.vertical ? "2 / 3" : "3 / 2",
                    transitionTimingFunction: "var(--ease-spatial)",
                  }}
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
                <span className="caption">{p.index}</span>
                <span className="caption text-muted-foreground transition-colors duration-500 group-hover:text-ink">
                  {p.type} · {p.place} · {p.year}
                </span>
              </div>
              <h3 className="display mt-4 t-title">{p.title}</h3>
            </button>
          </article>
        ))}
      </div>

      <ProjectRoom project={open} onClose={() => setOpenId(null)} />
    </section>
  );
}

/** A project is another room of the same building — it expands in place. */
function ProjectRoom({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <div
      aria-hidden={!project}
      role="dialog"
      aria-modal="true"
      aria-label={project?.title ?? "Project"}
      className="fixed inset-0 z-[60] overflow-y-auto bg-void text-ivory transition-[clip-path,opacity] duration-[900ms]"
      style={{
        transitionTimingFunction: "var(--ease-spatial)",
        clipPath: project ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
        opacity: project ? 1 : 0,
        pointerEvents: project ? "auto" : "none",
      }}
    >
      {project && (
        <>
          <button
            type="button"
            onClick={onClose}
            data-cursor="CLOSE"
            className="caption fixed right-5 top-6 z-10 border-b border-ivory/40 pb-1 no-native-cursor md:right-10 md:top-8"
          >
            RETURN TO ARCHIVE
          </button>

          <header className="flex min-h-[70vh] flex-col justify-end gutter pb-12 pt-[24vh]">
            <span className="caption text-ivory/45">{project.index}</span>
            <h2 className="display mt-4 t-hero">{project.title}</h2>
            <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-ivory/60">
              {project.statement}
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-y-4 border-t border-ivory/15 pt-5 caption text-ivory/50 md:grid-cols-4">
              <div>
                <dt className="text-ivory/30">TYPE</dt>
                <dd className="mt-1">{project.type}</dd>
              </div>
              <div>
                <dt className="text-ivory/30">PLACE</dt>
                <dd className="mt-1">{project.place}</dd>
              </div>
              <div>
                <dt className="text-ivory/30">YEAR</dt>
                <dd className="mt-1">{project.year}</dd>
              </div>
              <div>
                <dt className="text-ivory/30">AREA</dt>
                <dd className="mt-1">410 m²</dd>
              </div>
            </dl>
          </header>

          {project.sequence.map((s, i) => (
            <figure
              key={s.caption}
              className={
                i % 2 === 0
                  ? "mb-[12vh] gutter"
                  : "mb-[12vh] gutter md:ml-auto md:mr-[6vw] md:w-[52vw] md:pl-0"
              }
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                width={1536}
                height={1024}
                className="w-full object-cover"
                style={{ maxHeight: "88vh" }}
              />
              <figcaption className="caption mt-3 text-ivory/40">
                {String(i + 1).padStart(2, "0")} — {s.caption}
              </figcaption>
            </figure>
          ))}

          <div className="flex flex-col items-center gap-6 gutter pb-[16vh] pt-[8vh]">
            <span className="block h-16 w-px bg-ivory/25" />
            <button
              type="button"
              onClick={onClose}
              data-cursor="CLOSE"
              className="display t-title no-native-cursor"
            >
              Leave the room
            </button>
          </div>
        </>
      )}
    </div>
  );
}
