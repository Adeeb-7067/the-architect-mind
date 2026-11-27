import { useRef } from "react";
import front from "@/assets/project-01.jpg";
import back from "@/assets/project-03.jpg";
import { mapRange, usePointerParallax, useSceneProgress } from "@/lib/motion";

/**
 * The signature moment — a photograph separates into its architectural layers,
 * is read as a dimensional scene, then realigns as a different room.
 */
const LAYERS = [
  { clip: "inset(0 0 62% 0)", label: "CEILING PLANE", depth: 0 },
  { clip: "inset(20% 0 46% 0)", label: "LIGHT", depth: 1 },
  { clip: "inset(38% 0 30% 0)", label: "WALL", depth: 2 },
  { clip: "inset(58% 0 12% 0)", label: "OBJECT", depth: 3 },
  { clip: "inset(80% 0 0 0)", label: "FLOOR", depth: 4 },
];

export function Dissection() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.1);
  const pointer = usePointerParallax(1);

  const split = mapRange(p, 0.12, 0.52) - mapRange(p, 0.62, 0.86);
  const swap = mapRange(p, 0.8, 0.96);
  const tiltX = -pointer.y * 5 * split - split * 8;
  const tiltY = pointer.x * 7 * split;

  return (
    <section
      ref={scene}
      data-tone="dark"
      className="relative h-[420vh] bg-void text-ivory"
      aria-label="Sectional reading of a project photograph"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <span className="caption absolute left-6 top-24 text-ivory/40 md:left-10">
          SECTIONAL READING
        </span>

        <div
          className="relative h-[58vh] w-[88vw] md:h-[70vh] md:w-[66vw]"
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative h-full w-full"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${1 - split * 0.12})`,
            }}
          >
            {LAYERS.map((l) => (
              <div
                key={l.label}
                className="absolute inset-0"
                style={{
                  clipPath: l.clip,
                  transform: `translateZ(${l.depth * split * 90}px) translateY(${(l.depth - 2) * split * 30}px)`,
                }}
              >
                <img
                  src={front}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="h-full w-full object-cover"
                  style={{ opacity: 1 - swap }}
                />
                <img
                  src={back}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: swap }}
                />
                <span
                  className="caption absolute right-2 top-2 text-ivory/70"
                  style={{ opacity: split }}
                >
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p
          className="absolute bottom-[8vh] left-6 max-w-[26ch] text-sm leading-relaxed text-ivory/55 md:left-10"
          style={{ opacity: 0.4 + split * 0.6 }}
        >
          Every room is a stack of decisions. Pull them apart and the drawing
          returns.
        </p>
      </div>
    </section>
  );
}
