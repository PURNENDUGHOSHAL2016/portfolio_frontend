import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { getAuth, saveAuth, clearAuth } from "@/lib/storage"

interface User {
  _id: string
  email: string
  role: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
  isAuthenticated: boolean
}

const storedAuth = getAuth()

const initialState: AuthState = {
  user: storedAuth?.user || null,
  accessToken: storedAuth?.accessToken || null,
  isAuthenticated: !!storedAuth,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User
        accessToken: string
      }>
    ) => {
      state.user = action.payload.user
      state.accessToken = action.payload.accessToken
      state.isAuthenticated = true
      saveAuth({
        user: action.payload.user,
        accessToken: action.payload.accessToken,
      })
    },
    logout: (state) => {
      state.user = null
      state.accessToken = null
      state.isAuthenticated = false
      clearAuth()
    },
  },
})

export const { setCredentials, logout } = authSlice.actions

export default authSlice.reducer
