import { cn } from '@/lib/utils'

interface AvatarProps {
  name: string
  src?: string | null
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || '?'

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={48}
        height={48}
        loading="lazy"
        className={cn(
          'shrink-0 rounded-full object-cover ring-2 ring-white',
          sizes[size],
          className
        )}
      />
    )
  }

  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-full bg-slate-800 font-medium text-white ring-2 ring-white',
        sizes[size],
        className
      )}
      aria-hidden="true"
      translate="no"
    >
      {initials}
    </span>
  )
}
