import { baseApi } from "@/services/api/baseApi"

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.mutation({
      query: () => "/dashboard",
    }),
  }),
})

export const { useGetDashboardMutation } = dashboardApi
