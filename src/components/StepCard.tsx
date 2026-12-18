import { useState } from 'react';
import { ArrowRight, Check, Plane } from 'lucide-react';

interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  isVisited?: boolean;
  isAttentionActive?: boolean;
  entranceClassName?: string;
  onActionClick: () => void;
}

export function StepCard({
  stepNumber,
  title,
  description,
  buttonLabel,
  href,
  imageSrc,
  imageAlt,
  isVisited = false,
  isAttentionActive = false,
  entranceClassName = '',
  onActionClick,
}: StepCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const handleClick = () => {
    setIsClicking(true);
    onActionClick();
    window.setTimeout(() => {
      setIsClicking(false);
    }, 240);
  };

  return (
    <article
      className={[
        'group flex flex-col h-full overflow-hidden rounded-xl transition-colors duration-500 ease-out',
        isVisited ? 'bg-[#EFF7F2]' : 'bg-[#F7F8FA]',
        entranceClassName,
      ].join(' ')}
    >
      {/* Aviation photography container — scales harmoniously on desktop single-screen & crisp 16:9 on mobile */}
      <div className="relative w-full aspect-[16/9] md:aspect-auto md:flex-1 md:min-h-[155px] overflow-hidden bg-[#E9EDF2]">
        {!imgFailed ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            loading="eager"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#ECEFF4] px-6 text-center text-[#767E87]">
            <Plane className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.06em]">{title}</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="shrink-0 flex flex-col justify-between p-5 sm:p-6 lg:px-7 lg:py-5 xl:py-6">
        <div>
          {/* Clean unboxed step indicator row (+ animated green tick & VISITED label when completed) */}
          <div className="flex items-center justify-between gap-3">
            <span
              className={[
                'text-[0.75rem] font-semibold tracking-[0.14em] tabular-nums transition-colors duration-500',
                isVisited ? 'text-[#165B33]' : 'text-[#C8102E]',
              ].join(' ')}
            >
              {stepNumber}
            </span>

            {isVisited && (
              <span
                className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold tracking-[0.12em] text-[#165B33] animate-visited-in"
                aria-live="polite"
              >
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#165B33] text-white animate-tick-in"
                  aria-hidden="true"
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>VISITED</span>
              </span>
            )}
          </div>

          {/* Step title */}
          <h2
            className={[
              'mt-2 text-[1.0625rem] sm:text-[1.1875rem] font-semibold tracking-[0.025em] leading-snug transition-colors duration-500',
              isVisited ? 'text-[#144729]' : 'text-[#252A30]',
            ].join(' ')}
          >
            {title}
          </h2>

          {/* Step description */}
          <p className="mt-1.5 text-[0.875rem] sm:text-[0.9rem] leading-relaxed text-[#5A626B] md:min-h-[2.85rem]">
            {description}
          </p>
        </div>

        {/* Action link styled identically across both cards, opening cleanly in a new browser tab */}
        <div className="mt-4 lg:mt-5">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className={[
              'inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg text-[0.8125rem] sm:text-[0.875rem] font-semibold tracking-[0.06em] text-white whitespace-nowrap shrink-0 transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985]',
              isVisited
                ? 'bg-[#165B33] hover:bg-[#114828] focus-visible:outline-[#165B33]'
                : 'bg-[#C8102E] hover:bg-[#AA0D26] focus-visible:outline-[#C8102E]',
              isAttentionActive && !isVisited ? 'animate-step2-attention' : '',
              isClicking ? 'animate-button-click' : '',
            ].join(' ')}
          >
            <span>{buttonLabel}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
