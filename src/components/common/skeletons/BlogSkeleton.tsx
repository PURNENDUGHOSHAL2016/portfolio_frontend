import { Skeleton } from "@/components/ui/skeleton"

export const BlogSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-xl border">
      <Skeleton className="h-56 w-full" />

      <div className="space-y-4 p-5">
        <Skeleton className="h-7 w-3/4" />

        <div className="flex gap-4">
          <Skeleton className="h-4 w-24" />

          <Skeleton className="h-4 w-20" />
        </div>

        <Skeleton className="h-4 w-full" />

        <Skeleton className="h-4 w-5/6" />

        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  )
}
