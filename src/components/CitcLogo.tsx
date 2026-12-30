import {useId} from 'react';

// Traced from the official logo artwork, in that image's pixel coordinates.
const GLOSS = 'M221 400.1H504.8V513A261 261 0 0 1 221 513Z';
const TRACES =
  'M220 469.9H316M432.8 454.7H382.7a13 13 0 0 0-13 13V685M272.5 533.7H333.6' +
  'a5.5 5.5 0 0 1 5.5 5.5V685M220 583H299.9a8.4 8.4 0 0 1 8.4 8.4V643.6M506 510H439.2' +
  'a13 13 0 0 0-13 13V565.4M473.5 559.4V612.1a12.2 12.2 0 0 1-12.2 12.2H426.5' +
  'a12 12 0 0 0-12 12V685';
const RINGS = [
  [329, 469.9], [446, 454.6], [259.4, 533.6],
  [308.3, 656.5], [426.3, 578.4], [473.5, 546.4],
];
const NCIT =
  'M544.3 413.9H555.1L566 444.6V413.9H574.4V459.5H564L552.9 428.3V459.5H544.3Z' +
  'M609.7 429.4H600.4V426.5C600.4 421.8 598.6 419.5 595 419.5' +
  'C591 419.5 589 422.5 589 430V443C589 450.5 591 453.5 595 453.5' +
  'C598.8 453.5 600.8 451 600.8 446V441.8H610V445C610 455 604.8 460.5 595 460.5' +
  'C584.8 460.5 579.8 454.5 579.8 442.5V430.8C579.8 418.8 584.8 412.8 595 412.8' +
  'C604.6 412.8 609.7 418 609.7 427.5ZM615.2 413.9H624.6V459.5H615.2ZM628.9 413.9' +
  'H657.9V420.9H647.9V459.5H638.6V420.9H628.9Z';
const CITC =
  'M532.3 508.4C532.3 484.4 543.9 470.4 569.1 470.4H596' +
  'C621.2 470.4 632.8 484.4 632.8 508.4V555.7H592.3V510.8a5 5 0 0 0-5-5h-9.1' +
  'a5 5 0 0 0-5 5V636.5a5 5 0 0 0 5 5h9.8a5 5 0 0 0 5-5V585.8H633.2V639.1' +
  'C633.2 663.1 621.6 677.1 596.4 677.1H569.1C543.9 677.1 532.3 663.1 532.3 639.1Z' +
  'M647.1 472.2H687.6V675.3H647.1ZM698 472.2H788V508.5H763.4V675.3H722.7V508.5H698Z' +
  'M796 508.4C796 484.4 807.6 470.4 832.8 470.4H859.7' +
  'C884.9 470.4 896.5 484.4 896.5 508.4V555.7H856V510.8a5 5 0 0 0-5-5h-9.1' +
  'a5 5 0 0 0-5 5V636.5a5 5 0 0 0 5 5h9.8a5 5 0 0 0 5-5V585.8H896.9V639.1' +
  'C896.9 663.1 885.3 677.1 860.1 677.1H832.8C807.6 677.1 796 663.1 796 639.1Z';

interface CitcLogoProps {
  /** `mark` is the circuit tile alone, for small sizes. */
  variant?: 'full' | 'mark';
  className?: string;
}

/** Decorative: always place it next to the club name as text. */
export default function CitcLogo({variant = 'full', className}: CitcLogoProps) {
  const clipId = useId();

  return (
    <svg
      viewBox={variant === 'full' ? '221 400 676 284.5' : '221 400 284 284.5'}
      className={className}
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <rect x="221" y="400.1" width="283.8" height="284.3" rx="24.3" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <path fill="#1C64D0" d="M221 400H505V685H221z" />
        <path fill="#2B6FD3" d={GLOSS} />
        <g fill="none" stroke="#fff" strokeWidth="6.2">
          <path d={TRACES} />
          {RINGS.map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="12.9" />
          ))}
        </g>
      </g>
      {variant === 'full' ? (
        <>
          <path className="fill-[#1964D1] dark:fill-[#5E9DF5]" d={NCIT} />
          <path className="fill-[#001129] dark:fill-white" d={CITC} />
        </>
      ) : null}
    </svg>
  );
}
