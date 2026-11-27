import { useEffect, useState } from "react";

const ENTRIES = [
  { id: "threshold", label: "THRESHOLD", n: "I" },
  { id: "practice", label: "PRACTICE", n: "II" },
  { id: "form", label: "FORM", n: "III" },
  { id: "material", label: "MATERIAL", n: "IV" },
  { id: "light", label: "LIGHT", n: "V" },
  { id: "proportion", label: "PROPORTION", n: "VI" },
  { id: "process", label: "PROCESS", n: "VII" },
  { id: "archive", label: "PROJECTS", n: "VIII" },
  { id: "voices", label: "VOICES", n: "IX" },
  { id: "atmosphere", label: "ATMOSPHERE", n: "X" },
  { id: "exit", label: "CONTACT", n: "XI" },
];


/** Floating wordmark + spatial index overlay (no conventional nav bar). */
export function SpatialIndex() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const zones = Array.from(
      document.querySelectorAll<HTMLElement>("[data-tone]"),
    );
    if (!zones.length) return;
    const check = () => {
      const y = 48;
      let tone = "dark";
      for (const z of zones) {
        const r = z.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) tone = z.dataset["tone"] ?? "dark";
      }
      setDark(tone === "dark");
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const tone = dark ? "text-ivory" : "text-ink";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gutter py-6 mix-blend-difference md:py-8 ${open ? "text-ivory" : tone}`}
      >
        <a
          href="#threshold"
          className="pointer-events-auto caption no-native-cursor"
          data-cursor="TOP"
        >
          ATELIER
          <br />
          NOCTE
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close index" : "Open index"}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-current no-native-cursor"
          data-cursor={open ? "CLOSE" : "INDEX"}
        >
          <span className="flex h-3 w-3 flex-col justify-between">
            <span
              className="rule w-full transition-transform duration-500"
              style={{
                transform: open ? "translateY(5px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="rule w-full transition-transform duration-500"
              style={{
                transform: open ? "translateY(-5px) rotate(-45deg)" : "none",
              }}
            />
          </span>
        </button>
      </header>

      <nav
        aria-hidden={!open}
        className="fixed inset-0 z-40 bg-void text-ivory transition-[clip-path,opacity] duration-[900ms]"
        style={{
          transitionTimingFunction: "var(--ease-spatial)",
          clipPath: open ? "inset(0% 0 0% 0)" : "inset(50% 0 50% 0)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="flex h-full flex-col justify-center gutter">
          <ul>
            {ENTRIES.map((e, i) => (
              <li key={e.id} className="border-t border-ivory/15 last:border-b">
                <a
                  href={`#${e.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline gap-6 py-3 no-native-cursor md:py-4"
                  data-cursor="ENTER"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : "translateY(18px)",
                    transition: `opacity 700ms ${120 + i * 45}ms, transform 900ms ${120 + i * 45}ms var(--ease-spatial)`,
                  }}
                >
                  <span className="caption w-8 text-ivory/40">{e.n}</span>
                  <span className="display t-statement transition-[padding] duration-500 group-hover:pl-4">
                    {e.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-2 caption text-ivory/45">
            <span>MUMBAI — LISBON</span>
            <span>EST. 2014</span>
            <span>STUDIO@ATELIERNOCTE.COM</span>
          </div>
        </div>
      </nav>
    </>
  );
}
