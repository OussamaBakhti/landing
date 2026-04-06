export default function Matchmaker() {
  return (
    <div className="w-full flex flex-col gap-5">
      {/* Matchmaker card */}
      <div
        className="rounded-3xl p-6 shadow-md text-white mb-5"
        style={{
          background: "linear-gradient(135deg, #E8404D 0%, #E8404D 100%)",
        }}
      >
        {/* Icon */}
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
          <span className="text-2xl">🃏</span>
        </div>

        <h3
          className="text-xl font-bold mb-2"
          style={{ fontFamily: "'League Spartan', sans-serif" }}
        >
          The Matchmaker
        </h3>
        <p className="text-white/80 text-sm leading-relaxed mb-4">
          Looking for a fourth player for Catan? Our "The Play" tag lets you
          meet new friends.
        </p>

        {/* Tags */}
        <div className="flex gap-2">
          <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            🎲 SOCIAL PLAY
          </span>
          <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            💛 FRIENDSHIP MODE
          </span>
        </div>
      </div>

      {/* Rage Level card */}
      <div
        className="rounded-3xl p-7 shadow-md text-white text-center"
        style={{ background: "#002D6B" }}
      >
        <p className="text-sm font-semibold text-[#7EAEE8] uppercase tracking-widest mb-2">
          Strictly monitored
        </p>
        <div
          className="text-6xl font-black mb-1 inline-block pulse-ring rounded-full px-2"
          style={{
            fontFamily: "'League Spartan', sans-serif",
            color: "#E8404D",
          }}
        >
          0%
        </div>
        <p
          className="text-xl font-bold text-white mb-3"
          style={{ fontFamily: "'League Spartan', sans-serif" }}
        >
          RAGE LEVEL
        </p>
        <p className="text-white/60 text-xs leading-relaxed max-w-[200px] mx-auto">
          Strictly monitored as a wholesome, high-energy environment.
        </p>
      </div>
    </div>
  );
}
