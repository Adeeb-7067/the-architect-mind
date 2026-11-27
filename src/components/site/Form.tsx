import { useRef } from "react";
import project02 from "@/assets/project-02.jpg";
import project01 from "@/assets/project-01.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

/** Scene III — FORM. Cropped typography, geometry, images entering from edges. */
export function Form() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene);

  const word = -8 + mapRange(p, 0, 1) * -26; // horizontal drift, cropped
  const slabIn = mapRange(p, 0.08, 0.5);
  const tallIn = mapRange(p, 0.3, 0.78);

  return (
    <section
      id="form"
      ref={scene}
      data-tone="light"
      className="relative h-[260vh] bg-ivory text-ink"
      aria-label="Form"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <span className="caption absolute left-6 top-24 text-muted-foreground md:left-10">
          III — FORM
        </span>

        <h2
          className="display pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[38vw] leading-none md:text-[26vw]"
          style={{ transform: `translate(${word}vw, -50%)` }}
        >
          FORM
        </h2>

        <img
          src={project01}
          alt="Bench and light slot in a travertine room"
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute right-0 top-[14vh] w-[46vw] object-cover md:w-[34vw]"
          style={{
            transform: `translateX(${(1 - slabIn) * 60}%)`,
            height: "34vh",
          }}
        />

        <img
          src={project02}
          alt="Oak slat corridor with arched opening"
          loading="lazy"
          width={1024}
          height={1536}
          className="absolute bottom-0 left-[8vw] w-[34vw] object-cover md:left-[18vw] md:w-[19vw]"
          style={{
            height: `${tallIn * 56}vh`,
            objectPosition: "center bottom",
          }}
        />

        <span
          className="absolute bottom-[22vh] right-[8vw] block w-px bg-ink/30"
          style={{ height: `${mapRange(p, 0.2, 0.9) * 30}vh` }}
        />

        <p
          className="absolute bottom-[8vh] right-5 max-w-[26ch] text-sm leading-relaxed text-muted-foreground md:right-10"
          style={{ opacity: mapRange(p, 0.45, 0.7) }}
        >
          Volume before surface. A silhouette is decided long before a material
          is chosen.
        </p>
      </div>
    </section>
  );
}
