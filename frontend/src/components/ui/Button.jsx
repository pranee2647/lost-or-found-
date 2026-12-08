import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm shadow-blue-600/20 hover:from-blue-700 hover:to-purple-700 focus-visible:ring-blue-500',
  navy:
    'bg-navy-900 text-white shadow-sm hover:bg-navy-800 focus-visible:ring-navy-700',
  secondary:
    'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 focus-visible:ring-blue-500',
  purple:
    'bg-purple-600 text-white shadow-sm shadow-purple-600/20 hover:bg-purple-700 focus-visible:ring-purple-500',
  outline:
    'bg-white text-navy-900 border border-slate-300 hover:border-navy-700 hover:bg-slate-50 focus-visible:ring-blue-500',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-navy-900 focus-visible:ring-slate-400',
  danger:
    'bg-rose-600 text-white shadow-sm hover:bg-rose-700 focus-visible:ring-rose-500',
}

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-xl',
}

/**
 * Reusable Button supporting router links, loading spinners, and icon slots.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon: LeftIcon = null,
  rightIcon: RightIcon = null,
  to = null,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading
  const variantStyle = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const sizeStyle = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  const baseClasses = [
    'inline-flex items-center justify-center font-semibold transition-all duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-55 cursor-pointer select-none',
    variantStyle,
    sizeStyle,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{children}</span>
      {!loading && RightIcon && (
        <RightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </>
  )

  if (to && !isDisabled) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} disabled={isDisabled} className={baseClasses} {...props}>
      {content}
    </button>
  )
}

