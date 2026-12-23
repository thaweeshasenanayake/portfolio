export function TaxIllustration() {
  return (
    <svg
      className="block w-full"
      viewBox="0 0 640 460"
      role="img"
      aria-label="Illustration of dollar income passing through a tax calculator and coming out as a sorted summary"
    >
      <circle cx="330" cy="236" r="214" className="fill-secondary" />
      <g transform="rotate(-9 150 190)">
        <rect x="42" y="92" width="226" height="118" rx="8" className="fill-border-strong" />
        <rect x="34" y="82" width="226" height="118" rx="8" className="fill-muted" />
        <rect
          x="46"
          y="94"
          width="202"
          height="94"
          rx="4"
          fill="none"
          className="stroke-primary"
          strokeWidth="3"
        />
        <circle cx="147" cy="141" r="33" className="fill-highlight" />
        <text
          x="147"
          y="157"
          textAnchor="middle"
          fontFamily="var(--font-display), sans-serif"
          fontWeight="800"
          fontSize="44"
          className="fill-primary"
        >
          $
        </text>
      </g>
      <rect x="236" y="62" width="250" height="352" rx="24" className="fill-border-strong" />
      <rect x="222" y="48" width="250" height="352" rx="24" className="fill-primary" />
      <path
        d="M246 48h202a24 24 0 0 1 24 24v6a24 24 0 0 0-24-20H246a24 24 0 0 0-24 20v-6a24 24 0 0 1 24-24z"
        className="fill-accent"
      />
      <rect x="246" y="76" width="202" height="76" rx="10" className="fill-muted" />
      <rect x="262" y="96" width="74" height="12" rx="6" className="fill-highlight" />
      <rect x="262" y="118" width="170" height="16" rx="8" className="fill-primary" />
      <g className="fill-chart-soft">
        <rect x="246" y="172" width="58" height="46" rx="10" />
        <rect x="318" y="172" width="58" height="46" rx="10" />
        <rect x="390" y="172" width="58" height="46" rx="10" />
        <rect x="246" y="230" width="58" height="46" rx="10" />
        <rect x="318" y="230" width="58" height="46" rx="10" />
        <rect x="390" y="230" width="58" height="46" rx="10" />
        <rect x="246" y="288" width="58" height="46" rx="10" />
        <rect x="318" y="288" width="58" height="46" rx="10" />
      </g>
      <rect x="390" y="288" width="58" height="92" rx="10" className="fill-white" />
      <path
        d="M406 326h26M406 342h26"
        className="stroke-secondary"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="246" y="346" width="130" height="34" rx="10" className="fill-highlight" />
      <g transform="rotate(6 520 320)">
        <path
          d="M438 236h166v176l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-13-10-13 10z"
          className="fill-border-strong"
          transform="translate(9 11)"
        />
        <path
          d="M438 236h166v176l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-13-10-13 10z"
          className="fill-white"
        />
        <rect x="456" y="256" width="78" height="12" rx="6" className="fill-primary" />
        <rect x="456" y="288" width="130" height="18" rx="4" className="fill-secondary" />
        <rect x="456" y="316" width="86" height="18" rx="4" className="fill-highlight" />
        <rect x="456" y="344" width="44" height="18" rx="4" className="fill-primary" />
      </g>
    </svg>
  );
}
