const features = ["Low Latency Performance", "4-Player Local Co-op"];

export default function PS5Arena() {
  return (
    <div className="w-full h-full">
      <div className="rounded-3xl overflow-hidden shadow-md bg-white border border-[#CCE0FF] h-full lg:flex">
        {/* Image */}
        <div className="relative h-44 lg:h-auto lg:w-2/5 overflow-hidden flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&auto=format&fit=crop&q=80"
            alt="PS5 gaming station setup"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          {/* PS5 badge */}
          <div
            className="absolute top-3 right-3 text-white text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "#004AAD" }}
          >
            PS5
          </div>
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
            PS5 Arena
          </h3>
          <p className="text-[#4A6BA3] text-sm leading-relaxed mb-4">
            4K ultra-wide screens, ergonomic seating, and the latest titles.
            Host a challenge and destroy your neighbor in a friendly face-off.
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
                  style={{ backgroundColor: "#E8404D" }}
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
              backgroundColor: "#E8404D",
              fontFamily: "'League Spartan', sans-serif",
            }}
          >
            Check Station Availability
          </a>
        </div>
      </div>
    </div>
  );
}
