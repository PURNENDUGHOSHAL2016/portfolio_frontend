import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Project } from "@/types/project.types"
import { DeleteProjectDialog } from "./DeleteProjectDialog"

interface Props {
  projects: Project[]
  onDelete: (id: string) => void
}

export const ProjectTable = ({ projects, onDelete }: Props) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Views</TableHead>
          <TableHead>featured</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project._id}>
            <TableCell>{project.title}</TableCell>
            <TableCell>{project.views}</TableCell>
            <TableCell>{project.featured ? "Yes" : "No"}</TableCell>
            <TableCell>
              <DeleteProjectDialog onDelete={() => onDelete(project._id)} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
