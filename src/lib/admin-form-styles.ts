/** Shared Tailwind classes for the admin dashboard. */
export const adminLabelClass =
  'block text-sm font-medium text-forest mb-1.5';

export const adminHintClass = 'text-sm text-moss mt-1.5';

/** 16px on phones: iOS zooms the page into smaller inputs. */
export const adminInputClass =
  'w-full px-3.5 py-2.5 rounded-xl border border-sage bg-surface text-base sm:text-sm text-forest placeholder:text-moss';

export const adminCardClass =
  'bg-surface rounded-2xl border border-stone overflow-hidden';

export const adminSectionClass =
  'bg-surface rounded-2xl border border-stone p-5 sm:p-6 space-y-5';

export const adminSectionTitleClass = 'text-lg font-semibold text-forest';

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

/** `text-alabaster` flips with `bg-forest`, so both stay readable in dark mode. */
export const adminPrimaryButtonClass =
  `${buttonBase} bg-forest text-alabaster hover:bg-forest/85`;

export const adminSecondaryButtonClass =
  `${buttonBase} border border-sage bg-surface text-forest hover:bg-clay-light`;

/** Wraps a visually hidden file input, so it shows the input's focus and disabled state. */
export const adminFileButtonClass =
  `${adminSecondaryButtonClass} relative has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-dark has-disabled:opacity-50 has-disabled:cursor-not-allowed`;

export const adminDangerButtonClass =
  'inline-flex items-center rounded-lg px-3 py-2 text-xs font-semibold bg-terracotta text-alabaster hover:bg-terracotta/85 transition-colors cursor-pointer disabled:opacity-50';

export const adminQuietButtonClass =
  'inline-flex items-center rounded-lg px-3 py-2 text-xs font-semibold text-forest hover:bg-clay-light transition-colors cursor-pointer';

export const adminIconButtonClass =
  'inline-flex items-center justify-center size-10 shrink-0 rounded-xl text-moss hover:text-forest hover:bg-clay-light transition-colors cursor-pointer disabled:opacity-50';

export const adminBadgeClass =
  'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap bg-clay-light text-forest';

export const adminTextLinkClass =
  'font-semibold text-sage-dark underline-offset-4 hover:underline';

export const adminThClass =
  'text-left px-4 sm:px-6 py-3 text-xs font-semibold text-moss whitespace-nowrap';

export const adminTdClass = 'px-4 sm:px-6 py-3.5 text-sm text-forest';
