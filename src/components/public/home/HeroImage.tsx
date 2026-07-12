export const HeroImage = () => {
  return (
    <div className="flex justify-center">
      <div className="relative">
        {/* Outer ring pulse */}
        <div className="bg-primary/10 animate-ring-pulse absolute inset-0 rounded-full" />

        {/* Gradient ring border */}
        <div className="from-primary via-primary/50 absolute -inset-1 rounded-full bg-gradient-to-br to-transparent blur-sm opacity-60" />

        {/* Avatar circle */}
        <div className="from-primary/30 via-primary/10 relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br to-background shadow-2xl lg:h-88 lg:w-88 border border-primary/20">
          {/* Initials */}
          <div className="flex flex-col items-center select-none">
            <span className="text-6xl font-bold text-gradient lg:text-7xl leading-none">PG</span>
            <span className="text-muted-foreground mt-2 text-sm font-medium tracking-widest uppercase">
              Software Engineer
            </span>
          </div>
        </div>

        {/* Floating tech badge 1 */}
        <div className="absolute -top-2 -right-4 animate-float rounded-xl border bg-card px-3 py-2 text-xs font-medium shadow-lg">
          <span className="text-primary">⚛</span> React 19
        </div>

        {/* Floating tech badge 2 */}
        <div
          className="absolute -bottom-2 -left-6 animate-float rounded-xl border bg-card px-3 py-2 text-xs font-medium shadow-lg"
          style={{ animationDelay: "1.5s" }}
        >
          <span className="text-primary">🟢</span> Node.js
        </div>

        {/* Floating tech badge 3 */}
        <div
          className="absolute top-1/2 -right-8 animate-float rounded-xl border bg-card px-3 py-2 text-xs font-medium shadow-lg"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="text-primary">🔷</span> TypeScript
        </div>
      </div>
    </div>
  )
}
