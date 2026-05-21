export function HowToJoin() {
  const steps = [
    {
      step: "01",
      title: "Follow AEON & BNB Chain",
      desc: "Follow @aspect_aeon and @BNBCHAIN on X (Twitter) and join the official Telegram/Discord communities.",
      cta: { label: "Follow on X", href: "#" },
    },
    {
      step: "02",
      title: "Complete Campaign Tasks",
      desc: "Visit the campaign page on Galxe/TaskOn to complete social and on-chain tasks to earn points.",
      cta: { label: "Go to Campaign", href: "#" },
    },
    {
      step: "03",
      title: "Claim Your Pack",
      desc: "Once you've earned enough points, claim your Agent Survival Pack reward directly to your BNB Chain wallet.",
      cta: { label: "Claim Rewards", href: "#" },
    },
  ];

  return (
    <section id="how-to-join" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-purple-400/60 tracking-widest uppercase">
            Get Started
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            How to <span className="text-purple-400">Join</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg">
            Three simple steps to get your Agent Survival Pack.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="card-border rounded-2xl p-8 flex flex-col md:flex-row md:items-center gap-6 transition-all duration-300"
            >
              <div className="text-5xl font-bold text-gold/20 font-mono shrink-0">
                {s.step}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-zinc-400">{s.desc}</p>
              </div>
              <a
                href={s.cta.href}
                className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full border border-gold/20 text-gold text-sm font-medium hover:bg-gold/10 transition-all"
              >
                {s.cta.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
