const features = ["Curated Strategy Selection", "Weekly Tournament Nights"];

export default function BoardGameBliss() {
  return (
    <div className="w-full h-full">
      <div className="rounded-3xl overflow-hidden shadow-md bg-white border border-[#CCE0FF] h-full lg:flex">
        {/* Image */}
        <div className="relative h-44 lg:h-auto lg:w-2/5 overflow-hidden flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&auto=format&fit=crop&q=80"
            alt="Board games spread on a table"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5 lg:p-7 flex flex-col justify-center">
          <h3
            className="text-xl font-bold mb-2"
            style={{
              fontFamily: "'League Spartan', sans-serif",
              color: "#002D6B",
            }}
          >
            Board Game Bliss
          </h3>
          <p className="text-[#4A6BA3] text-sm leading-relaxed mb-4">
            From strategic deep-dives to party game chaos: 300+ titles
            available, plus our weekly Tournament Nights to keep you keen.
          </p>

          {/* Feature list */}
          <ul className="space-y-2 mb-5">
            {features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2 text-sm text-[#002D6B] font-medium"
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                  style={{ backgroundColor: "#004AAD" }}
                >
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#reserve"
            className="inline-block font-bold text-sm text-white px-5 py-2.5 rounded-full transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "#004AAD",
              fontFamily: "'League Spartan', sans-serif",
            }}
          >
            Browse Game Library
          </a>
        </div>
      </div>
    </div>
  );
}
