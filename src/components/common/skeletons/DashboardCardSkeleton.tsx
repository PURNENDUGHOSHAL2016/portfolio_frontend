import { Skeleton } from "@/components/ui/skeleton"

export const DashboardCardSkeleton = () => {
  return (
    <div className="rounded-xl border p-6">
      <Skeleton className="h-5 w-28" />

      <Skeleton className="mt-5 h-10 w-20" />
    </div>
  )
}
