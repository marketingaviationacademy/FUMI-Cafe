/**
 * Subtle light-grey technical aviation vector illustrations:
 * - Background technical DA40 single-engine aircraft wireframe sketches,
 *   VOR compass navigation arcs, and delicate flight-path trajectories.
 * - Minimal aircraft silhouette + curved flight path near the main heading.
 *
 * Strictly light cool grey on pure white so the two step cards remain the main focus.
 */

export function BackgroundAviationArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none animate-gateway-art"
    >
      {/* Top-left subtle VOR navigation compass rose & radial arcs */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden sm:block absolute -top-20 -left-20 w-[300px] lg:w-[360px] h-auto text-[#E2E6EC]"
      >
        <circle cx="180" cy="180" r="148" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="180" cy="180" r="112" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="180" cy="180" r="68" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" />
        <line x1="180" y1="22" x2="180" y2="338" stroke="currentColor" strokeWidth="0.75" />
        <line x1="22" y1="180" x2="338" y2="180" stroke="currentColor" strokeWidth="0.75" />
        <line x1="74" y1="74" x2="286" y2="286" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
        <line x1="286" y1="74" x2="74" y2="286" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
        {/* Compass degree ticks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const r1 = i % 2 === 0 ? 105 : 108;
          const r2 = 112;
          return (
            <line
              key={i}
              x1={180 + r1 * Math.cos(angle)}
              y1={180 + r1 * Math.sin(angle)}
              x2={180 + r2 * Math.cos(angle)}
              y2={180 + r2 * Math.sin(angle)}
              stroke="currentColor"
              strokeWidth="1"
            />
          );
        })}
        {/* Small waypoint diamond */}
        <polygon points="180,174 186,180 180,186 174,180" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Top-right technical top-down Diamond DA40 single-engine aircraft schematic */}
      <svg
        viewBox="0 0 380 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden md:block absolute top-4 right-2 lg:top-6 lg:right-8 w-[240px] lg:w-[310px] h-auto text-[#E1E6EC]"
      >
        <g transform="translate(190,132) rotate(-24) translate(-190,-132)">
          {/* Technical reference axis */}
          <line x1="40" y1="132" x2="340" y2="132" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 5" />
          <line x1="176" y1="18" x2="176" y2="246" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 5" />

          {/* Swept sleek single-engine training aircraft wings */}
          <path
            d="M158 122 L176 26 L193 26 L190 122 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M158 142 L176 238 L193 238 L190 142 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          {/* Winglet tips */}
          <line x1="176" y1="26" x2="178" y2="18" stroke="currentColor" strokeWidth="1.1" />
          <line x1="176" y1="238" x2="178" y2="246" stroke="currentColor" strokeWidth="1.1" />

          {/* Control surface / aileron lines */}
          <line x1="185" y1="36" x2="184" y2="112" stroke="currentColor" strokeWidth="0.7" />
          <line x1="185" y1="152" x2="184" y2="228" stroke="currentColor" strokeWidth="0.7" />

          {/* Streamlined fuselage */}
          <path
            d="M274 132 C266 122 240 116 192 117 L106 125 L82 128 L82 136 L106 139 L192 147 C240 148 266 142 274 132 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Panoramic cockpit canopy outline */}
          <path
            d="M228 132 C222 125 204 123 182 124 L164 128 L164 136 L182 140 C204 141 222 139 228 132 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          {/* T-tail horizontal stabilizer */}
          <path
            d="M84 128 L76 96 L88 96 L98 126"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M84 136 L76 168 L88 168 L98 138"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Nose spinner & propeller arc */}
          <path d="M274 128 L283 132 L274 136" stroke="currentColor" strokeWidth="1.1" />
          <line x1="279" y1="112" x2="279" y2="152" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        </g>

        {/* Curved flight vector trail */}
        <path
          d="M16 242 C72 222 112 198 142 178"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Bottom-left delicate side-profile flight trajectory & runway centerline ticks */}
      <svg
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block absolute bottom-3 left-6 w-[280px] h-auto text-[#E4E8EE]"
      >
        <path
          d="M12 126 Q116 118 198 84 T342 26"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="198" cy="84" r="3.5" stroke="currentColor" strokeWidth="1" />
        <circle cx="198" cy="84" r="9" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
        {/* Minimal runway alignment marks */}
        <line x1="12" y1="136" x2="112" y2="136" stroke="currentColor" strokeWidth="0.9" />
        <line x1="24" y1="132" x2="24" y2="140" stroke="currentColor" strokeWidth="0.8" />
        <line x1="44" y1="132" x2="44" y2="140" stroke="currentColor" strokeWidth="0.8" />
        <line x1="64" y1="132" x2="64" y2="140" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Bottom-right subtle navigation arc */}
      <svg
        viewBox="0 0 260 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block absolute -bottom-8 -right-8 w-[220px] h-auto text-[#E5E9EF]"
      >
        <circle cx="220" cy="160" r="130" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 6" />
        <circle cx="220" cy="160" r="88" stroke="currentColor" strokeWidth="0.8" />
        <line x1="90" y1="160" x2="220" y2="160" stroke="currentColor" strokeWidth="0.75" />
        <line x1="220" y1="30" x2="220" y2="160" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    </div>
  );
}

/**
 * Very subtle flight-path curve and sleek aircraft silhouette near the main heading.
 */
export function HeaderFlightPath() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center my-2 sm:my-2.5 animate-gateway-art"
    >
      <svg
        viewBox="0 0 240 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[170px] sm:w-[210px] h-5"
      >
        {/* Subtle left flight trajectory */}
        <path
          d="M8 15 C42 15 68 12 104 12"
          stroke="#CFD6DF"
          strokeWidth="1.1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        {/* Origin waypoint dot */}
        <circle cx="8" cy="15" r="2" fill="#CFD6DF" />

        {/* Clean single-engine training aircraft silhouette (pointing right along flight path) */}
        <g transform="translate(114, 12)">
          <path
            d="M15 0 L10.5 -1.1 L4.5 -1.2 L0.5 -7.5 L-1.6 -7.5 L0.6 -1.2 L-6.2 -1.1 L-8.6 -3.8 L-10.1 -3.8 L-8.8 0 L-10.1 3.8 L-8.6 3.8 L-6.2 1.1 L0.6 1.2 L-1.6 7.5 L0.5 7.5 L4.5 1.2 L10.5 1.1 Z"
            fill="#9BA5B1"
          />
        </g>

        {/* Subtle onward trajectory */}
        <path
          d="M138 12 C172 12 200 9 232 9"
          stroke="#DCE1E8"
          strokeWidth="1"
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
        {/* Subtle Airways red destination horizon mark */}
        <circle cx="232" cy="9" r="2" fill="#C8102E" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
