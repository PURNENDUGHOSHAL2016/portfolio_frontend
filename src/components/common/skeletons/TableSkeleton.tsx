import { Skeleton } from "@/components/ui/skeleton"

interface TableSkeletonProps {
  rows?: number
}

export const TableSkeleton = ({ rows = 6 }: TableSkeletonProps) => {
  return (
    <div className="rounded-xl border">
      <div className="border-b p-4">
        <Skeleton className="h-6 w-48" />
      </div>

      <div className="divide-y">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="flex items-center justify-between p-4">
            <Skeleton className="h-5 w-56" />

            <Skeleton className="h-5 w-24" />

            <Skeleton className="h-5 w-16" />

            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    </div>
  )
}
