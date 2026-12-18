/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { cockpitAudio } from './audio/cockpitAudio';
import { AcademyLogo } from './components/AcademyLogo';
import { BackgroundAviationArt, HeaderFlightPath } from './components/AviationGraphics';
import { StepCard } from './components/StepCard';
import { GATEWAY_ASSETS, GATEWAY_CONTENT, GATEWAY_LINKS } from './config/gatewayConfig';

export default function App() {
  /**
   * Temporary in-memory React state ONLY (never persisted to localStorage,
   * sessionStorage, cookies, or any database). Automatically resets to false
   * whenever the gateway page is refreshed or reopened.
   */
  const [isStep1Visited, setIsStep1Visited] = useState(false);

  useEffect(() => {
    // Attempt subtle aviation cabin ambience + soft opening startup shimmer immediately
    void cockpitAudio.tryStartOnLoad();

    // If browser autoplay is blocked, unlock smoothly on the first user gesture
    // without displaying any permission prompt or interfering with clicks.
    const handleFirstGesture = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const isDirectActionClick = Boolean(target?.closest('a, button'));
      cockpitAudio.unlockFromGesture(isDirectActionClick);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const handleStep1Click = () => {
    cockpitAudio.playStep1Confirm();
    setIsStep1Visited(true);
  };

  const handleStep2Click = () => {
    cockpitAudio.playStep2Confirm();
  };

  return (
    <div className="relative min-h-dvh lg:h-dvh lg:overflow-hidden w-full bg-white text-[#2B2F33] flex flex-col justify-between px-4 sm:px-6 lg:px-10 py-5 sm:py-6 lg:py-6">
      {/* Subtle light-grey technical aircraft & navigation illustrations */}
      <BackgroundAviationArt />

      {/* Centered Header: Official Logo, Heading & Supporting Copy */}
      <header className="relative z-10 shrink-0 w-full max-w-[1060px] mx-auto text-center pt-0.5">
        <AcademyLogo />

        <HeaderFlightPath />

        <h1 className="text-[1.375rem] sm:text-[1.6875rem] lg:text-[1.9rem] xl:text-[2.05rem] font-semibold tracking-[0.04em] text-[#252A30] leading-tight text-balance animate-gateway-heading">
          {GATEWAY_CONTENT.heading}
        </h1>

        <p className="mt-2 text-[0.84375rem] sm:text-[0.9375rem] text-[#5A626B] max-w-[36rem] mx-auto leading-relaxed animate-gateway-heading">
          {GATEWAY_CONTENT.subheading}
        </p>
      </header>

      {/* Main Two-Column Step Gateway */}
      <main className="relative z-10 flex-1 min-h-0 w-full max-w-[1060px] mx-auto my-5 sm:my-6 lg:my-5 flex items-center justify-center">
        <section
          aria-label="Student Pilot Onboarding Steps"
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-stretch lg:h-full lg:max-h-[470px] xl:max-h-[530px]"
        >
          <StepCard
            stepNumber={GATEWAY_CONTENT.step1.numberLabel}
            title={GATEWAY_CONTENT.step1.title}
            description={GATEWAY_CONTENT.step1.description}
            buttonLabel={GATEWAY_CONTENT.step1.buttonLabel}
            href={GATEWAY_LINKS.academyWebsiteUrl}
            imageSrc={GATEWAY_ASSETS.step1FleetImage}
            imageAlt={GATEWAY_CONTENT.step1.imageAlt}
            isVisited={isStep1Visited}
            entranceClassName="animate-card-left"
            onActionClick={handleStep1Click}
          />

          <StepCard
            stepNumber={GATEWAY_CONTENT.step2.numberLabel}
            title={GATEWAY_CONTENT.step2.title}
            description={GATEWAY_CONTENT.step2.description}
            buttonLabel={GATEWAY_CONTENT.step2.buttonLabel}
            href={GATEWAY_LINKS.googleFormUrl}
            imageSrc={GATEWAY_ASSETS.step2CockpitImage}
            imageAlt={GATEWAY_CONTENT.step2.imageAlt}
            isAttentionActive={isStep1Visited}
            entranceClassName="animate-card-right"
            onActionClick={handleStep2Click}
          />
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 shrink-0 w-full max-w-[1060px] mx-auto text-center pb-0.5 animate-gateway-footer">
        <p className="text-[0.75rem] sm:text-[0.8125rem] font-semibold tracking-[0.12em] text-[#3A4047]">
          {GATEWAY_CONTENT.footerTagline}
        </p>
        <p className="mt-1 text-[0.75rem] text-[#767E87] tracking-[0.02em]">
          {GATEWAY_CONTENT.footerAcademy}
        </p>
      </footer>
    </div>
  );
}
