import { useEffect, useRef, useState, type RefObject } from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const mapRange = (
  v: number,
  inMin: number,
  inMax: number,
  outMin = 0,
  outMax = 1,
) => clamp((v - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;

export const smoothstep = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};

/** Progress 0..1 of a tall scene element travelling through the viewport. */
export function useSceneProgress(
  ref: RefObject<HTMLElement | null>,
  ease = 0.12,
) {
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let active = false;
    let current = 0;
    let target = 0;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      target =
        travel > 4
          ? clamp(-r.top / travel)
          : clamp((window.innerHeight - r.top) / window.innerHeight);
    };

    const loop = () => {
      measure();
      current += (target - current) * (reduced ? 1 : ease);
      if (Math.abs(target - current) < 0.0004) current = target;
      setProgress((prev) => (Math.abs(prev - current) > 0.0006 ? current : prev));
      if (active) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !active) {
          active = true;
          raf = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && active) {
          active = false;
          cancelAnimationFrame(raf);
          measure();
          current = target;
          setProgress(target);
        }
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [ref, ease, reduced]);

  return progress;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}

/** Pointer position normalised to -1..1 from viewport centre, smoothed. */
export function usePointerParallax(strength = 1) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2 * strength,
        y: (e.clientY / window.innerHeight - 0.5) * 2 * strength,
      };
    };
    const loop = () => {
      cur.x += (target.current.x - cur.x) * 0.06;
      cur.y += (target.current.y - cur.y) * 0.06;
      setPos({ x: cur.x, y: cur.y });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [strength, reduced]);

  return pos;
}
