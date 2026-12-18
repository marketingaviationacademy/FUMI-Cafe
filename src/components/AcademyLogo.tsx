import { useState } from 'react';
import { GATEWAY_ASSETS, GATEWAY_CONTENT } from '../config/gatewayConfig';

/**
 * Renders the exact official uploaded Airways Aviation Academy logo without any
 * distortion, cropping, or recolouring.
 *
 * When the official logo file has not yet been placed at GATEWAY_ASSETS.officialLogoSrc,
 * gracefully displays a clean, dignified Airways Aviation Academy typographic lockup
 * so no broken image ever appears.
 */
export function AcademyLogo() {
  const [logoError, setLogoError] = useState(false);

  if (!logoError) {
    return (
      <div className="flex items-center justify-center animate-gateway-logo">
        <img
          src={GATEWAY_ASSETS.officialLogoSrc}
          alt={`${GATEWAY_CONTENT.academyName} — ${GATEWAY_CONTENT.location}`}
          referrerPolicy="no-referrer"
          onError={() => setLogoError(true)}
          className="h-11 sm:h-12 lg:h-[54px] w-auto max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center justify-center gap-3 select-none animate-gateway-logo"
      aria-label={`${GATEWAY_CONTENT.academyName} — ${GATEWAY_CONTENT.location}`}
    >
      {/* Minimalist aviation wing emblem in Airways crimson red */}
      <svg
        viewBox="0 0 40 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 sm:w-9 h-auto shrink-0"
        aria-hidden="true"
      >
        <path d="M2 21 L22 7 L38 7 L16 21 Z" fill="#C8102E" />
        <path d="M9 24 L25 14 L34 14 L18 24 Z" fill="#2B2F33" />
      </svg>

      <div className="text-left leading-none">
        <div className="text-[1.0625rem] sm:text-[1.1875rem] font-bold tracking-[0.14em] text-[#252A30]">
          AIRWAYS AVIATION
        </div>
        <div className="mt-1 flex items-center gap-2 text-[0.6875rem] sm:text-[0.75rem] font-semibold tracking-[0.2em] text-[#6B737D]">
          <span>ACADEMY</span>
          <span aria-hidden="true" className="text-[#C8102E]">·</span>
          <span>HYDERABAD</span>
        </div>
      </div>
    </div>
  );
}
