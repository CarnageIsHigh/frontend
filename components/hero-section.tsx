export function HeroSection() {
  return (
    <section className="pt-32 pb-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto glass glass-strong rounded-[3rem] px-8 py-16 md:px-12 text-center">
        <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          New Collection 2025
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          Wear the culture
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          Curated streetwear pieces that define the moment. Premium quality, exclusive designs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <a
            href="/collection"
            className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-2xl hover:opacity-90 transition-opacity"
          >
            Shop Collection
          </a>
          <a
            href="/about"
            className="px-8 py-4 glass font-medium rounded-2xl hover:bg-secondary/80 transition-colors text-foreground"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
