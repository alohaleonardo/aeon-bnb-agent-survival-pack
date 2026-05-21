export function Rewards() {
  const tiers = [
    {
      name: "Starter Pack",
      amount: "5 USDT",
      color: "gold",
      perks: [
        "AEON Protocol Access Token",
        "BNB Chain Gas Credits",
        "Community Badge NFT",
      ],
    },
    {
      name: "Pro Pack",
      amount: "25 USDT",
      color: "cyan",
      perks: [
        "Everything in Starter",
        "Premium Agent Toolkit",
        "Early Access to AEON V2",
        "Exclusive Discord Role",
      ],
      featured: true,
    },
    {
      name: "Elite Pack",
      amount: "100 USDT",
      color: "purple",
      perks: [
        "Everything in Pro",
        "1-on-1 Agent Setup Session",
        "Whitelist for Token Launch",
        "Lifetime AEON Membership",
        "Revenue Share Access",
      ],
    },
  ];

  return (
    <section id="rewards" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-cyan/60 tracking-widest uppercase">
            Reward Tiers
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Choose Your <span className="text-gradient-cyan">Survival Pack</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Three tiers of packs, each loaded with exclusive perks for your AI
            agent journey on BNB Chain.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                tier.featured
                  ? "card-border glow-cyan scale-105"
                  : "card-border"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan/20 border border-cyan/30 text-cyan text-xs font-medium">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold text-white mb-2">
                {tier.name}
              </h3>
              <div
                className={`text-3xl font-bold mb-6 ${
                  tier.color === "gold"
                    ? "text-gradient-gold"
                    : tier.color === "cyan"
                      ? "text-gradient-cyan"
                      : "text-purple-400"
                }`}
              >
                {tier.amount}
              </div>
              <ul className="space-y-3">
                {tier.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-3 text-zinc-300 text-sm"
                  >
                    <svg
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        tier.color === "gold"
                          ? "text-gold"
                          : tier.color === "cyan"
                            ? "text-cyan"
                            : "text-purple-400"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
