export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-[128px] animate-pulse-glow" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-gold/80 font-medium">
            Campaign Live
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="text-gradient-gold">Agent</span>
          <br />
          <span className="text-white">Survival Pack</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-4">
          AEON x BNB Chain exclusive campaign. Gear up your AI agent with the
          ultimate on-chain survival toolkit.
        </p>
        <p className="text-sm text-zinc-500 mb-10">
          Limited slots. First come, first served.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#how-to-join"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold to-yellow-400 text-black font-semibold text-lg hover:shadow-[0_0_40px_rgba(240,185,11,0.4)] transition-all animate-gradient"
          >
            Get Your Survival Pack
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-zinc-700 text-zinc-300 font-medium text-lg hover:border-gold/40 hover:text-white transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <div className="text-2xl md:text-3xl font-bold text-gradient-gold">
              10K+
            </div>
            <div className="text-xs text-zinc-500 mt-1">Survival Packs</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-gradient-cyan">
              $50K
            </div>
            <div className="text-xs text-zinc-500 mt-1">Total Rewards</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-purple-400">
              BNB
            </div>
            <div className="text-xs text-zinc-500 mt-1">Chain</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-zinc-600">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />
      </div>
    </section>
  );
}
