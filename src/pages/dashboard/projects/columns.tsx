import type { ColumnDef } from "@tanstack/react-table"
import type { Project } from "@/types/project.types"
import { Button } from "@/components/ui/button"
import { ArrowUpDown } from "lucide-react"

export const columns: ColumnDef<Project>[] = [
  {
    accessorKey: "title",

    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Title
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "views",
    header: "Views",
  },
  {
    accessorKey: "featured",
    header: "Featured",
    cell: ({ row }) => (row.original.featured ? "Yes" : "No"),
  },
]
