import { baseApi } from "./baseApi"
import type { ApiResponse } from "@/types/api.types"
import type { Blog } from "@/types/blog.types"

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.mutation<ApiResponse<Blog[]>, void>({
      query: () => ({
        url: "/blogs",
        method: "GET",
      }),
    }),

    getBlog: builder.mutation<ApiResponse<Blog>, string>({
      query: (data) => ({
        url: `/blogs/${data}`,
        method: "GET",
      }),
    }),

    createBlog: builder.mutation<ApiResponse<Blog>, Partial<Blog>>({
      query: (data) => ({
        url: "/blogs",
        method: "POST",
        body: data,
      }),
    }),

    updateBlog: builder.mutation<
      ApiResponse<Blog>,
      { id: string; data: Partial<Blog> }
    >({
      query: ({ id, data }) => ({
        url: `/blogs/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    deleteBlog: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "DELETE",
      }),
    }),
  }),
})

export const {
  useGetBlogsMutation,
  useGetBlogMutation,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
} = blogApi
