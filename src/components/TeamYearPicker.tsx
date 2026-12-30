'use client';

import {sortYearsDesc} from '@/lib/years';
import type {Member} from '@/types';

interface TeamYearPickerProps {
  members: Member[];
  activeYear: number;
  onSelectYear: (year: number) => void;
}

export default function TeamYearPicker({
  members,
  activeYear,
  onSelectYear,
}: TeamYearPickerProps) {
  const years = sortYearsDesc(members.map((m) => m.memberYear));
  const latestYear = years[0];

  if (years.length <= 1) return null;

  const scrollToRoster = (year: number) => {
    onSelectYear(year);
    requestAnimationFrame(() => {
      document
          .getElementById('team-roster')
          ?.scrollIntoView({block: 'start'});
    });
  };

  return (
    <section
      id="team-year-picker"
      className="mt-20 pt-12 border-t border-slate-200 dark:border-white/10 scroll-mt-28"
      aria-labelledby="team-year-picker-heading"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2
          id="team-year-picker-heading"
          className="text-xl md:text-2xl font-bold text-citc-navy dark:text-white mb-2"
        >
          Browse past teams
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">
          Select an academic year. Latest shown first.
        </p>

        <div
          className="flex flex-wrap justify-center gap-4 sm:gap-5"
          role="group"
          aria-label="Academic years"
        >
          {years.map((year) => {
            const count = members.filter((m) => m.memberYear === year).length;
            const isActive = activeYear === year;
            const isCurrent = year === latestYear;

            return (
              <button
                key={year}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToRoster(year)}
                className={`flex flex-col items-center justify-center w-[7.5rem] h-[7.5rem] sm:w-32 sm:h-32 rounded-full border-2 transition-colors ${
                  isActive ?
                    'border-citc-blue bg-citc-blue text-white ' :
                    'border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 text-citc-navy dark:text-white hover:border-citc-blue/50 hover:bg-citc-blue-muted dark:hover:bg-citc-blue/10'
                }`}
              >
                <span className="text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                  {year}
                </span>
                <span
                  className={`mt-1.5 text-xs font-semibold uppercase tracking-wide ${
                    isActive ? 'text-white/90' : 'text-citc-blue'
                  }`}
                >
                  {isCurrent ? 'Current' : 'Past'}
                </span>
                <span
                  className={`mt-0.5 text-xs ${
                    isActive ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count} {count === 1 ? 'member' : 'members'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
