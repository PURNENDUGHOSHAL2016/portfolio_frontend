import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { env } from "../../lib/env"
import type { RootState } from "../../app/store/store"

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: env.apiUrl,
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState
      const token = state.auth.accessToken

      if (token) {
        headers.set("Authorization", `Bearer ${token}`)
      }
      return headers
    },
  }),

  endpoints: () => ({}),
})
