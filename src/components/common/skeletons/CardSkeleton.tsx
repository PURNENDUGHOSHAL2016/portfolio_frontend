import { Skeleton } from "@/components/ui/skeleton"

export const CardSkeleton = () => {
  return (
    <div className="space-y-4 rounded-xl border p-4">
      <Skeleton className="h-48 w-full rounded-lg" />

      <Skeleton className="h-6 w-3/4" />

      <Skeleton className="h-4 w-full" />

      <Skeleton className="h-4 w-5/6" />

      <div className="flex gap-2">
        <Skeleton className="h-8 w-20" />

        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  )
}
