import { useRef } from "react";
import room from "@/assets/project-03.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

/** Scene VII — the emotional pause. */
export function Atmosphere() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.08);

  return (
    <section
      id="atmosphere"
      ref={scene}
      data-tone="dark"
      className="relative h-[240vh] bg-void text-ivory"
      aria-label="Atmosphere"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <img
          src={room}
          alt="Pendant light glowing in a dark plaster room"
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            transform: `scale(${1.08 + p * 0.06})`,
            opacity: 0.35 + mapRange(p, 0, 0.5) * 0.5,
          }}
        />
        <span className="caption absolute left-6 top-24 text-ivory/40 md:left-10">
          X — ATMOSPHERE
        </span>
        <h2
          className="display absolute bottom-[16vh] left-6 max-w-[12ch] t-statement md:left-12"
          style={{
            opacity: mapRange(p, 0.2, 0.5) - mapRange(p, 0.88, 1),
            transform: `translateY(${(1 - mapRange(p, 0.2, 0.6)) * 30}px)`,
          }}
        >
          Silence is a finish.
        </h2>
      </div>
    </section>
  );
}
