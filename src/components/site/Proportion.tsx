import { useRef } from "react";
import drawing from "@/assets/drawing-plan.jpg";
import built from "@/assets/project-02.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

/** Scene VI — PROPORTION. The drawing resolves into the built room: idea → drawing → space. */
export function Proportion() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene);

  const wipe = mapRange(p, 0.18, 0.82);
  const grid = mapRange(p, 0.05, 0.35) - mapRange(p, 0.6, 0.9);

  return (
    <section
      id="proportion"
      ref={scene}
      data-tone="light"
      className="relative h-[340vh] bg-ivory text-ink"
      aria-label="Proportion"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <span className="caption absolute left-6 top-24 z-10 text-muted-foreground md:left-10">
          VI — PROPORTION
        </span>

        <figure className="relative mx-auto h-[62vh] w-[86vw] md:h-[70vh] md:w-[62vw]">
          <img
            src={drawing}
            alt="Plan and section drawing of the residence"
            loading="lazy"
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={built}
            alt="The completed corridor of the residence"
            loading="lazy"
            width={1024}
            height={1536}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)` }}
          />
          {/* the drafting grid */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: Math.max(0, grid) * 0.5,
              backgroundImage:
                "linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)",
              backgroundSize: "8.33% 12.5%",
            }}
          />
          <span
            className="absolute inset-y-0 w-px bg-ink"
            style={{ left: `${wipe * 100}%`, opacity: wipe > 0.01 && wipe < 0.99 ? 0.6 : 0 }}
          />
          <figcaption className="caption absolute -bottom-8 left-0 flex gap-8 text-muted-foreground">
            <span style={{ opacity: 1 - wipe }}>DRAWING</span>
            <span style={{ opacity: wipe }}>SPACE</span>
          </figcaption>
        </figure>

        <p className="caption absolute bottom-[7vh] right-5 text-muted-foreground md:right-10">
          IDEA → DRAWING → SPACE
        </p>
      </div>
    </section>
  );
}
