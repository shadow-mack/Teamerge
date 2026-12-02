import { cn } from '@/lib/utils'

/** Two teammates' branches converging into one, drawn in `currentColor`. */
export function TeamergeMark({
  className,
  title
}: {
  className?: string
  title?: string
}): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.5}
      strokeLinecap="round"
      className={cn('shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g opacity={0.6}>
        <path d="M44 14v14c0 5-3 9-8 11" />
        <circle cx="44" cy="14" r="5.5" fill="currentColor" stroke="none" />
      </g>
      <path d="M20 14v14c0 8 6 12 12 14 6 2 12 5 12 10" />
      <circle cx="20" cy="14" r="5.5" fill="currentColor" stroke="none" />
      <circle cx="44" cy="52" r="5.5" fill="currentColor" stroke="none" />
    </svg>
  )
}
