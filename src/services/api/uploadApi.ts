import { baseApi } from "./baseApi"

export const uploadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadImage: builder.mutation<
      {
        success: boolean
        imageUrl: string
      },
      FormData
    >({
      query: (data) => ({
        url: "/projects/upload",
        method: "POST",
        body: data,
      }),
    }),
  }),
})

export const { useUploadImageMutation } = uploadApi
