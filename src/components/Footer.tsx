export function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-yellow-300 flex items-center justify-center font-bold text-black text-sm">
              A
            </div>
            <span className="font-semibold text-white">
              AEON <span className="text-gold/60">x</span> BNB Chain
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-gold transition-colors">
              X (Twitter)
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Telegram
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Discord
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Docs
            </a>
          </div>

          <p className="text-xs text-zinc-600">
            &copy; 2026 AEON Protocol. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
