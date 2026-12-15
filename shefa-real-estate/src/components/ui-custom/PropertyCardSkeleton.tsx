import { cn } from '@/lib/utils'

interface PropertyCardSkeletonProps {
  variant?: 'default' | 'horizontal'
  className?: string
}

function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded bg-brand-navy/5', className)} />
}

export function PropertyCardSkeleton({ variant = 'default', className }: PropertyCardSkeletonProps) {
  if (variant === 'horizontal') {
    return (
      <div className={cn('flex overflow-hidden rounded-xl bg-white shadow-card', className)}>
        <Skeleton className="h-[200px] w-[40%] rounded-none" />
        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-3">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-full" />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-4">
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('h-[380px] overflow-hidden rounded-xl bg-white shadow-card', className)}>
      <Skeleton className="h-[55%] rounded-none" />
      <div className="flex h-[45%] flex-col justify-between p-4">
        <div className="space-y-2">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div>
          <div className="flex gap-3">
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-14" />
            <Skeleton className="h-4 w-16" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    </div>
  )
}
