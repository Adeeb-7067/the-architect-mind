import { useEffect, useRef } from "react";
import poster from "@/assets/project-01.jpg";
import { clamp, mapRange, useReducedMotion, useSceneProgress } from "@/lib/motion";

const VIDEO_SRC = "/cinematic-interior-scrub.mp4";

const CHAPTERS = [
  { at: 0.06, label: "DARKNESS" },
  { at: 0.24, label: "ASSEMBLY" },
  { at: 0.46, label: "STRUCTURE" },
  { at: 0.68, label: "LIGHT" },
  { at: 0.88, label: "INTERIOR" },
];

/**
 * Scene I — the doorway. Scroll drives the video timeline (never playback),
 * the aperture opens like a door, and the section releases when the cut ends.
 */
export function Threshold() {
  const scene = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const p = useSceneProgress(scene, 0.16);
  const reduced = useReducedMotion();

  // Keep the latest progress in a ref so the seek loop runs once, uninterrupted.
  const progress = useRef(0);
  progress.current = p;

  useEffect(() => {
    const v = video.current;
    if (!v) return;

    let raf = 0;
    let pendingTarget: number | null = null;
    let isSeeking = false;
    let lastSeekTime = 0;

    const performSeek = (time: number) => {
      const d = v.duration;
      if (!d || !Number.isFinite(d)) return;
      const targetTime = Math.max(0, Math.min(d - 0.04, time));

      // Avoid redundant seeks if already close enough (~1 frame at 30fps)
      if (Math.abs(v.currentTime - targetTime) < 0.033) return;

      isSeeking = true;
      lastSeekTime = performance.now();
      try {
        if (
          "fastSeek" in v &&
          typeof (v as unknown as { fastSeek: (t: number) => void }).fastSeek === "function"
        ) {
          (v as unknown as { fastSeek: (t: number) => void }).fastSeek(targetTime);
        } else {
          v.currentTime = targetTime;
        }
      } catch {
        v.currentTime = targetTime;
      }
    };

    const onSeeked = () => {
      isSeeking = false;
      if (pendingTarget !== null) {
        const next = pendingTarget;
        pendingTarget = null;
        if (Math.abs(v.currentTime - next) > 0.033) {
          performSeek(next);
        }
      }
    };

    v.addEventListener("seeked", onSeeked);

    // Warm up metadata and initial frame
    if (v.readyState < 2) {
      v.load();
    }

    let eased = 0;
    const loop = (timestamp: number) => {
      const d = v.duration;
      if (d && Number.isFinite(d) && v.readyState >= 1) {
        // full clip: scroll 0 → 1 maps across the entire timeline
        const target = clamp(mapRange(progress.current, 0.02, 0.98)) * Math.max(0, d - 0.04);
        eased += (target - eased) * (reduced ? 1 : 0.35);
        if (Math.abs(target - eased) < 0.004) eased = target;

        // Auto-recover if a browser fails to emit seeked within 150ms
        if (isSeeking && timestamp - lastSeekTime > 150) {
          isSeeking = false;
        }

        if (!isSeeking && !v.seeking) {
          if (Math.abs(v.currentTime - eased) > 0.033) {
            performSeek(eased);
          }
        } else {
          // Keep track of the freshest target while hardware seek is in flight
          pendingTarget = eased;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("seeked", onSeeked);
    };
  }, [reduced]);

  const open = mapRange(p, 0.03, 0.42);
  const doorW = 0.4 + open * 49.6; // % half-width of the aperture
  const doorH = 0.06 + open * 49.94;
  const enterOpacity = 1 - mapRange(p, 0, 0.09);
  const scale = 1.16 - mapRange(p, 0.05, 0.6) * 0.16;
  const active = CHAPTERS.filter((c) => p >= c.at).pop();

  return (
    <section
      id="threshold"
      ref={scene}
      data-tone="dark"
      className="relative h-[520vh] bg-void"
      aria-label="Threshold — cinematic entry sequence"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-void">
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(${50 - doorH}% ${50 - doorW}% ${50 - doorH}% ${50 - doorW}%)`,
            transition: "clip-path 120ms linear",
          }}
        >
          <video
            ref={video}
            src={VIDEO_SRC}
            poster={poster}
            muted
            playsInline
            preload="auto"
            aria-hidden
            className="h-full w-full object-cover"
            style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
          />
          <div
            className="absolute inset-0 bg-void"
            style={{ opacity: 0.55 - mapRange(p, 0.1, 0.7) * 0.5 }}
          />
        </div>

        {/* thin architectural line that becomes the doorway */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-ivory/25"
          style={{
            width: `${doorW * 2}%`,
            height: `${doorH * 2}%`,
            opacity: 1 - mapRange(p, 0.34, 0.5),
          }}
        />

        <div
          className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-4 text-ivory"
          style={{ opacity: enterOpacity }}
        >
          <span className="caption">ENTER</span>
          <span className="block h-14 w-px bg-ivory/40" />
          <span className="caption text-ivory/40">SCROLL</span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gutter pb-7 text-ivory md:pb-10">
          <p
            className="display max-w-[16ch] t-statement"
            style={{
              opacity: mapRange(p, 0.5, 0.72) - mapRange(p, 0.9, 1),
              transform: `translateY(${(1 - mapRange(p, 0.5, 0.75)) * 24}px)`,
            }}
          >
            Space is not filled. It is composed.
          </p>
          <div className="hidden items-center gap-4 md:flex">
            <span className="caption text-ivory/50">{active?.label ?? "—"}</span>
            <span className="relative block h-px w-40 bg-ivory/20">
              <span
                className="absolute inset-y-0 left-0 bg-ivory"
                style={{ width: `${p * 100}%` }}
              />
            </span>
            <span className="caption tabular-nums text-ivory/50">
              {String(Math.round(p * 100)).padStart(3, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
