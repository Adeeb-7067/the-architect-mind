import { useRef } from "react";
import stone from "@/assets/mat-stone.jpg";
import oak from "@/assets/mat-oak.jpg";
import plaster from "@/assets/mat-plaster.jpg";
import linen from "@/assets/mat-linen.jpg";
import bronze from "@/assets/mat-bronze.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

const MATERIALS = [
  { src: stone, name: "TRAVERTINE", note: "QUARRIED — TIVOLI" },
  { src: oak, name: "WHITE OAK", note: "RIFT SAWN — OILED" },
  { src: plaster, name: "LIME PLASTER", note: "HAND TROWELLED" },
  { src: linen, name: "RAW LINEN", note: "UNBLEACHED" },
  { src: bronze, name: "PATINATED BRONZE", note: "DARK WAX" },
];

/**
 * Scene IV — MATERIAL. Vertical scroll moves horizontally through the archive;
 * the final texture expands and becomes the transition surface into the next room.
 */
export function Material() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene);

  const travel = mapRange(p, 0.05, 0.82);
  const x = -travel * (MATERIALS.length - 1) * 62;
  const bloom = mapRange(p, 0.84, 1);

  return (
    <section
      id="material"
      ref={scene}
      data-tone="light"
      className="relative h-[420vh] bg-bone text-ink"
      aria-label="Material"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <span className="caption absolute left-6 top-24 z-10 text-muted-foreground md:left-10">
          IV — MATERIAL
        </span>

        <div
          className="absolute left-[19vw] top-1/2 flex -translate-y-1/2 items-center gap-[8vw] will-change-transform"
          style={{ transform: `translate3d(${x}vw, -50%, 0)` }}
        >
          {MATERIALS.map((m, i) => (
            <figure
              key={m.name}
              className="relative w-[54vw] shrink-0 md:w-[38vw]"
            >
              <img
                src={m.src}
                alt={`${m.name} surface study`}
                loading="lazy"
                width={1536}
                height={1024}
                className="h-[46vh] w-full object-cover md:h-[58vh]"
              />
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="caption">{m.name}</span>
                <span className="caption text-muted-foreground">{m.note}</span>
              </figcaption>
              <span className="caption absolute -top-6 left-0 text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </figure>
          ))}
        </div>

        <p className="absolute bottom-[8vh] left-6 max-w-[22ch] text-sm leading-relaxed text-muted-foreground md:left-10">
          Material changes the way light is felt.
        </p>

        {/* the last texture expands and becomes the wall of the next scene */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(${(1 - bloom) * 50}% ${(1 - bloom) * 50}% ${(1 - bloom) * 50}% ${(1 - bloom) * 50}%)`,
            opacity: bloom > 0 ? 1 : 0,
          }}
        >
          <img
            src={bronze}
            alt=""
            aria-hidden
            loading="lazy"
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
            style={{ transform: `scale(${1.1 - bloom * 0.1})` }}
          />
        </div>
      </div>
    </section>
  );
}
