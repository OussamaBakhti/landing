const avatars = [
  "https://i.pravatar.cc/40?img=1",
  "https://i.pravatar.cc/40?img=5",
  "https://i.pravatar.cc/40?img=9",
  "https://i.pravatar.cc/40?img=12",
  "https://i.pravatar.cc/40?img=20",
];

export default function BetterTogether() {
  return (
    <div className="w-full h-full">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#CCE0FF] h-full">
        <h2
          className="text-2xl font-bold mb-3"
          style={{
            fontFamily: "'League Spartan', sans-serif",
            color: "#002D6B",
          }}
        >
          Better Together
        </h2>
        <p className="text-[#4A6BA3] text-sm leading-relaxed mb-5">
          Strangers become teammates over a deck of cards or a Sony game
          controller. No gatekeeping, just gameplay.
        </p>

        {/* Avatars row */}
        <div className="flex items-center gap-1">
          <div className="flex -space-x-2">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Player ${i + 1}MAD`}
                className="w-9 h-9 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <div className="ml-3">
            <p className="text-xs font-bold text-[#002D6B]">200+ members</p>
            <p className="text-xs text-[#4A6BA3]">joined this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
