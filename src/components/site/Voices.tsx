const VOICES = [
  {
    quote:
      "They spent a month doing nothing but watching the light in the flat. Everything that followed was inevitable.",
    who: "R. MEHTA",
    what: "PRIVATE CLIENT, MUMBAI",
  },
  {
    quote:
      "The only studio we've worked with that drew the joinery before choosing the furniture. It shows in every room.",
    who: "CASA VERDE HOTELS",
    what: "HOSPITALITY GROUP, LISBON",
  },
  {
    quote:
      "Two years on, nothing has dated and nothing has failed. That is the whole review.",
    who: "A. FONSECA",
    what: "APARTMENT, PORTO",
  },
];

const PRESS = [
  "WALLPAPER*",
  "DEZEEN",
  "ARCHITECTURAL DIGEST",
  "SIGHT UNSEEN",
  "DOMUS",
];

/** Scene IX — VOICES. Evidence that the work lands. */
export function Voices() {
  return (
    <section
      id="voices"
      data-tone="light"
      className="relative gutter bg-bone pb-[16vh] pt-[18vh] text-ink"
      aria-label="Clients and press"
    >
      <div className="mb-[8vh] flex items-baseline justify-between">
        <span className="caption text-muted-foreground">IX — VOICES</span>
        <span className="caption text-muted-foreground">CLIENTS & PRESS</span>
      </div>

      <ul className="grid grid-cols-12 gap-x-4 gap-y-14">
        {VOICES.map((v, i) => (
          <li
            key={v.who}
            className={
              i === 1
                ? "col-span-12 md:col-span-5 md:col-start-7 md:mt-[8vh]"
                : "col-span-12 md:col-span-5"
            }
          >
            <blockquote className="display t-title max-w-[22ch]">
              “{v.quote}”
            </blockquote>
            <div className="mt-6 border-t border-line pt-3">
              <span className="caption">{v.who}</span>
              <span className="caption ml-3 text-muted-foreground">
                {v.what}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-[14vh] flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-line pt-8">
        <span className="caption text-muted-foreground">PUBLISHED IN</span>
        {PRESS.map((n) => (
          <span key={n} className="caption">
            {n}
          </span>
        ))}
      </div>
    </section>
  );
}
