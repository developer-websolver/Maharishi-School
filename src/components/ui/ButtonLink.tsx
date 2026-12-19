import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { buttonStyles, type ButtonVariant } from './buttonStyles'

interface ButtonLinkProps {
  /** Same-page anchor (#about), tel:, mailto: or external URL. */
  href: string
  external?: boolean
  variant?: ButtonVariant
  arrow?: boolean
  className?: string
  children: ReactNode
}

export default function ButtonLink({
  href,
  external,
  variant,
  arrow,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonStyles(variant, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  )
}
