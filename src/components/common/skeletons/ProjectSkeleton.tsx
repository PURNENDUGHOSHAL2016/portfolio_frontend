import { Skeleton } from "@/components/ui/skeleton"

export const ProjectSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-xl border">
      <Skeleton className="h-56 w-full" />

      <div className="space-y-4 p-5">
        <Skeleton className="h-7 w-3/4" />

        <Skeleton className="h-4 w-full" />

        <Skeleton className="h-4 w-5/6" />

        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />

          <Skeleton className="h-6 w-16 rounded-full" />

          <Skeleton className="h-6 w-16 rounded-full" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1" />

          <Skeleton className="h-10 w-10" />

          <Skeleton className="h-10 w-10" />
        </div>
      </div>
    </div>
  )
}
