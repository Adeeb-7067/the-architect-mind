import { useRef } from "react";
import { mapRange, useSceneProgress } from "@/lib/motion";

/** Scene VIII — the way out, echoing the opening doorway. */
export function Exit() {
  const scene = useRef<HTMLElement>(null);
  const p = useSceneProgress(scene, 0.1);

  const door = mapRange(p, 0.55, 0.95);

  return (
    <section
      id="exit"
      ref={scene}
      data-tone="dark"
      className="relative h-[320vh] bg-void text-ivory"
      aria-label="Contact"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden gutter">
        <p
          className="display absolute max-w-[16ch] text-center t-statement"
          style={{
            opacity: mapRange(p, 0.04, 0.16) - mapRange(p, 0.3, 0.42),
          }}
        >
          Every space begins with an idea.
        </p>

        <p
          className="display absolute text-center t-hero"
          style={{
            opacity: mapRange(p, 0.44, 0.55) - mapRange(p, 0.66, 0.78),
          }}
        >
          Let’s build one.
        </p>

        {/* the doorway returns */}
        <div
          className="absolute flex flex-col items-center justify-center gap-6 overflow-hidden border border-ivory/20"
          style={{
            width: `${2 + door * 76}vw`,
            height: `${0.1 + door * 62}vh`,
            opacity: door > 0.02 ? 1 : 0,
          }}
        >
          <address
            className="flex flex-col items-center gap-5 not-italic"
            style={{ opacity: mapRange(p, 0.78, 0.92) }}
          >
            <a
              href="mailto:studio@ateliernocte.com"
              data-cursor="WRITE"
              className="caption no-native-cursor border-b border-ivory/30 pb-1"
            >
              STUDIO@ATELIERNOCTE.COM
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="caption no-native-cursor text-ivory/60"
            >
              INSTAGRAM
            </a>
            <span className="caption text-ivory/40">
              MUMBAI 400001 — LISBON 1200
            </span>
            <span className="caption text-ivory/40">
              +91 22 4000 1400 — NEW COMMISSIONS FROM MARCH 2027
            </span>
            <span className="body-copy max-w-[38ch] text-center text-ivory/50">
              Send the address, the floor plan if you have one, and when you
              hope to move in. We reply to every enquiry within five days.

            </span>
          </address>
        </div>

        <footer
          className="absolute inset-x-6 bottom-6 flex items-baseline justify-between caption text-ivory/30 md:inset-x-10"
          style={{ opacity: mapRange(p, 0.85, 1) }}
        >
          <span>ATELIER NOCTE</span>
          <a href="#threshold" data-cursor="AGAIN" className="no-native-cursor">
            ENTER AGAIN
          </a>
        </footer>
      </div>
    </section>
  );
}
