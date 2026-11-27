import { useRef } from "react";
import room from "@/assets/project-01.jpg";
import { mapRange, useSceneProgress } from "@/lib/motion";

/** Scene V — LIGHT. Scroll moves the sun; the sentence exists only while lit. */
export function Light() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.1);

  const sun = mapRange(p, 0.05, 0.95); // 0..1 across the room
  const lit = 1 - Math.abs(sun - 0.5) * 3.1; // sentence visible mid-travel

  return (
    <section
      id="light"
      ref={scene}
      data-tone="dark"
      className="relative h-[340vh] bg-void text-ivory"
      aria-label="Light"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-void">
        <img
          src={room}
          alt="Empty room in low light"
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.22, filter: "grayscale(0.4) brightness(0.55)" }}
        />

        {/* the moving blade of sunlight */}
        <div
          className="absolute inset-y-[-20%] w-[42vw] mix-blend-screen"
          style={{
            left: `${-30 + sun * 110}%`,
            transform: "skewX(-11deg)",
            background:
              "linear-gradient(100deg, transparent, oklch(0.93 0.05 82 / 0.5) 42%, oklch(0.97 0.03 88 / 0.62) 55%, transparent)",
            filter: "blur(24px)",
          }}
        />

        <span className="caption absolute left-6 top-24 text-ivory/40 md:left-10">
          V — LIGHT
        </span>

        <h2
          className="display absolute inset-x-6 top-1/2 -translate-y-1/2 t-statement md:inset-x-[16vw]"
          style={{
            opacity: Math.max(0, lit),
            filter: `blur(${(1 - Math.max(0, lit)) * 6}px)`,
          }}
        >
          Light gives space
          <br />
          its memory.
        </h2>

        <span
          className="caption absolute bottom-[8vh] right-5 text-ivory/35 md:right-10"
          style={{ opacity: 0.4 + Math.max(0, lit) * 0.6 }}
        >
          {`SOLAR — ${String(Math.round(6 + sun * 12)).padStart(2, "0")}:00`}
        </span>
      </div>
    </section>
  );
}
