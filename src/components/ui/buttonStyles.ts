export type ButtonVariant = 'primary' | 'outline' | 'light' | 'outlineLight'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold leading-none transition-colors duration-200 cursor-pointer'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-saffron-500 text-white hover:bg-saffron-600',
  outline: 'border border-forest-700 text-forest-800 hover:bg-forest-800 hover:text-white',
  light: 'bg-white text-forest-800 hover:bg-mist-100',
  outlineLight: 'border border-white/50 text-white hover:bg-white hover:text-forest-800',
}

export function buttonStyles(variant: ButtonVariant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`.trim()
}

/** Wrapper for two buttons: equal halves of one row on phones, natural widths from tablet up. */
export const buttonPair =
  'grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 max-sm:[&_:is(a,button)]:size-full max-sm:[&_:is(a,button)]:px-2 max-sm:[&_:is(a,button)]:text-center max-sm:[&_:is(a,button)]:text-[13px] max-sm:[&_:is(a,button)]:leading-tight max-sm:[&_svg]:hidden'
