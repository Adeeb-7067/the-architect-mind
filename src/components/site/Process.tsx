import { useRef } from "react";
import model from "@/assets/process-model.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

const STEPS = [
  {
    n: "01",
    title: "Survey",
    weeks: "WEEKS 1–3",
    body: "We measure the space, the light and the way you already live in it. Nothing is drawn yet.",
  },
  {
    n: "02",
    title: "Spatial concept",
    weeks: "WEEKS 4–10",
    body: "Plans, sections and a physical model. One idea, tested until it holds the whole project.",
  },
  {
    n: "03",
    title: "Material & light",
    weeks: "WEEKS 10–18",
    body: "Samples on site, mock-ups at full size, a lighting scheme drawn hour by hour.",
  },
  {
    n: "04",
    title: "Detail & joinery",
    weeks: "WEEKS 18–30",
    body: "Every junction drawn at 1:1 with our workshops before a single piece is cut.",
  },
  {
    n: "05",
    title: "Site & handover",
    weeks: "ONGOING",
    body: "Weekly supervision, one contact, and a room that is styled and photographed before you receive it.",
  },
];

/** Scene VII — PROCESS. How an engagement actually runs. */
export function Process() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.1);

  return (
    <section
      id="process"
      ref={scene}
      data-tone="dark"
      className="relative gutter bg-void pb-[18vh] pt-[20vh] text-ivory"
      aria-label="Process"
    >
      <div className="mb-[8vh] flex items-baseline justify-between">
        <span className="caption text-ivory/40">VII — PROCESS</span>
        <span className="caption text-ivory/40">HOW WE WORK</span>
      </div>

      <div className="grid grid-cols-12 gap-x-4 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="display max-w-[16ch] t-statement">
            Five movements, one continuous drawing.
          </h2>
          <ol className="mt-[8vh]">
            {STEPS.map((s, i) => {
              const on = mapRange(p, 0.05 + i * 0.11, 0.2 + i * 0.11);
              return (
                <li
                  key={s.n}
                  className="border-t border-ivory/15 py-6 last:border-b"
                  style={{
                    opacity: 0.25 + on * 0.75,
                    transform: `translateY(${(1 - on) * 14}px)`,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-6">
                    <span className="caption text-ivory/40">{s.n}</span>
                    <h3 className="display grow t-title">{s.title}</h3>
                    <span className="caption shrink-0 text-ivory/40">
                      {s.weeks}
                    </span>
                  </div>
                  <p className="body-copy mt-3 max-w-[52ch] pl-12 text-ivory/55">
                    {s.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <img
            src={model}
            alt="Basswood study model beside a rolled drawing"
            loading="lazy"
            width={1536}
            height={1024}
            className="w-full object-cover"
            style={{
              aspectRatio: "3 / 4",
              transform: `translateY(${(1 - mapRange(p, 0.1, 0.9)) * -40}px)`,
            }}
          />
          <p className="body-copy mt-5 text-ivory/55">
            Fees are fixed per stage and quoted after the survey. Typical
            engagements begin at ₹35 lakh / €38,000 for full interior
            architecture.
          </p>
        </div>
      </div>
    </section>
  );
}
