export function TaxIllustration() {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label="Illustration of dollar income passing through a tax calculator and coming out as a sorted summary"
    >
      <circle cx="330" cy="236" r="214" fill="#1f3dff" />
      <g transform="rotate(-9 150 190)">
        <rect x="42" y="92" width="226" height="118" rx="8" fill="#060a24" />
        <rect x="34" y="82" width="226" height="118" rx="8" fill="#dfe5ff" />
        <rect
          x="46"
          y="94"
          width="202"
          height="94"
          rx="4"
          fill="none"
          stroke="#26307a"
          strokeWidth="3"
        />
        <circle cx="147" cy="141" r="33" fill="#ff6b2c" />
        <text
          x="147"
          y="157"
          textAnchor="middle"
          fontFamily="var(--font-display), sans-serif"
          fontWeight="800"
          fontSize="44"
          fill="#26307a"
        >
          $
        </text>
      </g>
      <rect x="236" y="62" width="250" height="352" rx="24" fill="#060a24" />
      <rect x="222" y="48" width="250" height="352" rx="24" fill="#26307a" />
      <path
        d="M246 48h202a24 24 0 0 1 24 24v6a24 24 0 0 0-24-20H246a24 24 0 0 0-24 20v-6a24 24 0 0 1 24-24z"
        fill="#4655b8"
      />
      <rect x="246" y="76" width="202" height="76" rx="10" fill="#dfe5ff" />
      <rect x="262" y="96" width="74" height="12" rx="6" fill="#ff6b2c" />
      <rect x="262" y="118" width="170" height="16" rx="8" fill="#26307a" />
      <g fill="#9fb0ff">
        <rect x="246" y="172" width="58" height="46" rx="10" />
        <rect x="318" y="172" width="58" height="46" rx="10" />
        <rect x="390" y="172" width="58" height="46" rx="10" />
        <rect x="246" y="230" width="58" height="46" rx="10" />
        <rect x="318" y="230" width="58" height="46" rx="10" />
        <rect x="390" y="230" width="58" height="46" rx="10" />
        <rect x="246" y="288" width="58" height="46" rx="10" />
        <rect x="318" y="288" width="58" height="46" rx="10" />
      </g>
      <rect x="390" y="288" width="58" height="92" rx="10" fill="#fff" />
      <path d="M406 326h26M406 342h26" stroke="#1f3dff" strokeWidth="6" strokeLinecap="round" />
      <rect x="246" y="346" width="130" height="34" rx="10" fill="#ff6b2c" />
      <g transform="rotate(6 520 320)">
        <path
          d="M438 236h166v176l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-13-10-13 10z"
          fill="#060a24"
          transform="translate(9 11)"
        />
        <path
          d="M438 236h166v176l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-13-10-13 10z"
          fill="#fff"
        />
        <rect x="456" y="256" width="78" height="12" rx="6" fill="#26307a" />
        <rect x="456" y="288" width="130" height="18" rx="4" fill="#1f3dff" />
        <rect x="456" y="316" width="86" height="18" rx="4" fill="#ff6b2c" />
        <rect x="456" y="344" width="44" height="18" rx="4" fill="#26307a" />
      </g>
    </svg>
  );
}
