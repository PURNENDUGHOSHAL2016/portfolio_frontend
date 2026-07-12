import { baseApi } from "./baseApi"
import type { ApiResponse } from "@/types/api.types"
import type { Project } from "@/types/project.types"

export const projectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.mutation<ApiResponse<Project[]>, void>({
      query: () => ({
        url: "/projects",
        method: "GET",
      }),
    }),

    getProject: builder.mutation<ApiResponse<Project>, { data: string }>({
      query: ({ data }) => ({
        url: `/projects/${data}`,
        method: "GET",
      }),
    }),

    createProject: builder.mutation<ApiResponse<Project>, Partial<Project>>({
      query: (body) => ({
        url: "/projects",
        method: "POST",
        body,
      }),
    }),

    updateProject: builder.mutation<
      ApiResponse<Project>,
      { id: string; data: Partial<Project> }
    >({
      query: ({ id, data }) => ({
        url: `/projects/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    deleteProject: builder.mutation<ApiResponse<null>, { id: string }>({
      query: ({ id }) => ({
        url: `/projects/${id}`,
        method: "DELETE",
      }),
    }),
  }),
})

export const {
  useGetProjectsMutation,
  useGetProjectMutation,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectApi
