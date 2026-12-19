/** `compact` gives shorter fields on phones, for the pop-up form. */
export const inputClass = (hasError: boolean, compact = false) =>
  `block w-full rounded-xl border bg-mist-50 ${
    // 16px text on phones also stops iPhones zooming in when a field is tapped.
    compact ? 'px-3 py-2 text-base sm:px-4 sm:py-3 sm:text-[15px]' : 'px-4 py-3 text-[15px]'
  } text-ink placeholder:text-ink-soft/60 transition-colors duration-200 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/20 ${
    hasError ? 'border-red-600' : 'border-mist-200 hover:border-mist-300'
  }`
