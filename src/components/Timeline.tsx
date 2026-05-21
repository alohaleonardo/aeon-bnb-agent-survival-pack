export function Timeline() {
  const events = [
    {
      date: "May 21, 2026",
      title: "Campaign Launch",
      desc: "Tasks go live. Start earning your survival pack.",
      active: true,
    },
    {
      date: "June 4, 2026",
      title: "Mid-Campaign Bonus",
      desc: "Bonus multiplier activated for all active participants.",
      active: false,
    },
    {
      date: "June 18, 2026",
      title: "Campaign Ends",
      desc: "Final deadline for task completion and point accumulation.",
      active: false,
    },
    {
      date: "June 25, 2026",
      title: "Rewards Distribution",
      desc: "All earned rewards distributed to participant wallets.",
      active: false,
    },
  ];

  return (
    <section id="timeline" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-mono text-gold/60 tracking-widest uppercase">
            Timeline
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Campaign <span className="text-gradient-gold">Schedule</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-cyan/20 to-transparent" />

          <div className="space-y-12">
            {events.map((event, i) => (
              <div
                key={event.title}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 top-1">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      event.active
                        ? "bg-gold border-gold glow-gold"
                        : "bg-zinc-800 border-zinc-600"
                    }`}
                  />
                </div>

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    i % 2 === 0
                      ? "md:pr-12 md:text-right"
                      : "md:pl-12 md:text-left"
                  }`}
                >
                  <span
                    className={`text-sm font-mono ${event.active ? "text-gold" : "text-zinc-500"}`}
                  >
                    {event.date}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1 mb-1">
                    {event.title}
                  </h3>
                  <p className="text-zinc-400 text-sm">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
