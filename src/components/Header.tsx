export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-yellow-300 flex items-center justify-center font-bold text-black text-sm">
            A
          </div>
          <span className="font-semibold text-white tracking-tight">
            AEON <span className="text-gold/60">x</span> BNB Chain
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#about" className="hover:text-gold transition-colors">
            About
          </a>
          <a href="#rewards" className="hover:text-gold transition-colors">
            Rewards
          </a>
          <a href="#how-to-join" className="hover:text-gold transition-colors">
            How to Join
          </a>
          <a href="#timeline" className="hover:text-gold transition-colors">
            Timeline
          </a>
        </nav>
        <a
          href="#how-to-join"
          className="px-5 py-2 rounded-full bg-gold/10 text-gold border border-gold/20 text-sm font-medium hover:bg-gold/20 transition-all"
        >
          Join Now
        </a>
      </div>
    </header>
  );
}
