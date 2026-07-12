import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ErrorBoundary } from "react-error-boundary"
import { Provider } from "react-redux"
import { RouterProvider } from "react-router-dom"

import "./index.css"

import { store } from "./app/store/store"
import { router } from "./app/router"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { HelmetProvider } from "react-helmet-async"
import { ErrorFallback } from "@/components/common/ErrorFallback"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Provider store={store}>
        <ThemeProvider>
          <HelmetProvider>
            <RouterProvider router={router} />
          </HelmetProvider>
          <Toaster />
        </ThemeProvider>
      </Provider>
    </ErrorBoundary>
  </StrictMode>
)
