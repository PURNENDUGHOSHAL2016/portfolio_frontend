import LoadingBar from "react-top-loading-bar"
import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

export const PageLoader = () => {
  const location = useLocation()
  const ref = useRef<any>(null)

  useEffect(() => {
    ref.current?.continuousStart()

    const timeout = setTimeout(() => {
      ref.current?.complete()
    }, 400)

    return () => clearTimeout(timeout)
  }, [location.pathname])

  return (
    <LoadingBar
      // Use CSS variable for primary color (indigo)
      color="oklch(0.54 0.22 264)"
      height={2}
      ref={ref}
      shadow={false}
    />
  )
}
