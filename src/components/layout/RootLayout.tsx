import { Outlet } from "react-router-dom"

import { ScrollToTop } from "@/components/common/ScrollToTop"
import { BackToTop } from "@/components/common/BackToTop"
import { PageLoader } from "@/components/common/PageLoader"

export const RootLayout = () => {
  return (
    <>
      <PageLoader />

      <ScrollToTop />

      <Outlet />

      <BackToTop />
    </>
  )
}
