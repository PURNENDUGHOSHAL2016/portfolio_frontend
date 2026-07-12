import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu, Moon, Sun, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const navLinks = [
  { to: "/", label: "About", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/resume", label: "Resume" },
]

export const Navbar = () => {
  const { theme, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Detect scroll for background transition
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : theme === "light" ? "dark" : "dark")
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative text-sm font-medium transition-colors duration-200 py-2",
      "after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:rounded-full",
      "after:transition-transform after:duration-300 after:origin-left",
      isActive
        ? "text-primary after:bg-primary after:scale-x-100"
        : "text-muted-foreground hover:text-foreground after:bg-primary after:scale-x-0 hover:after:scale-x-100"
    )

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "block rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200",
      isActive
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    )

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "bg-sidebar border-border shadow-lg shadow-indigo-950/10"
            : "bg-sidebar border-border"
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2"
            aria-label="Purnendu Ghoshal — Home"
          >
            <div className="from-primary to-secondary flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition-transform duration-200 group-hover:scale-105">
              PG
            </div>
            <span className="font-heading text-lg font-bold tracking-tight text-foreground">
              Purnendu<span className="text-primary">.G</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="h-9 w-9 rounded-full text-muted-foreground hover:text-white hover:bg-[#1E0A4A]/40"
            >
              <Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full md:hidden text-muted-foreground hover:text-white"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu
                className={cn(
                  "h-5 w-5 transition-all duration-300",
                  mobileOpen ? "scale-0 rotate-90" : "scale-100 rotate-0"
                )}
              />
              <X
                className={cn(
                  "absolute h-5 w-5 transition-all duration-300",
                  mobileOpen ? "scale-100 rotate-0" : "scale-0 -rotate-90"
                )}
              />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal="true"
        className={cn(
          "bg-sidebar fixed top-16 right-0 z-40 h-[calc(100vh-4rem)] w-72 border-l border-border",
          "transform transition-transform duration-300 ease-in-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={mobileLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Purnendu Ghoshal
          </p>
        </div>
      </div>
    </>
  )
}
