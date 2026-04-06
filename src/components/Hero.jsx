export default function Hero({ onOpenMenu }) {
  return (
    <section className="relative bg-[#EEF4FF] overflow-hidden pt-12 md:pt-20 pb-0">
      {/* Blobs */}
      <div
        className="absolute -top-10 -right-10 w-64 h-64 rounded-full opacity-25 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #E8404D 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-24 -left-16 w-48 h-48 rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #004AAD 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: text */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-[#E8404D] text-white text-xs font-bold uppercase tracking-widest px-3 py-3 rounded-full mb-5 bounce-soft">
              &#9889; Best Bang!
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5"
              style={{
                fontFamily: "'League Spartan', sans-serif",
                color: "#002D6B",
              }}
            >
              RAGE FREE ZONE
            </h1>
            <p className="text-[#4A6BA3] text-base md:text-lg leading-relaxed mb-8 max-w-sm mx-auto md:mx-0">
              A lively community where digital thrills meet analog skills. Board
              gaming, specialty coffee, and zero toxicity.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
              <a
                href="#reserve"
                className="font-bold text-white px-7 py-3 rounded-full shadow-md transition-all hover:opacity-90 active:scale-95"
                style={{
                  backgroundColor: "#E8404D",
                  fontFamily: "'League Spartan', sans-serif",
                }}
              >
                Find a Table
              </a>
              <button
                onClick={onOpenMenu}
                className="font-bold px-7 py-3 rounded-full border-2 transition-all hover:bg-[#EEF4FF] active:scale-95 cursor-pointer"
                style={{
                  borderColor: "#002D6B",
                  color: "#002D6B",
                  fontFamily: "'League Spartan', sans-serif",
                  background: "transparent",
                }}
              >
                View Menu
              </button>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none mt-8 md:mt-0">
            <div
              className="rounded-3xl overflow-hidden shadow-2xl relative"
              style={{ backgroundColor: "#001A4D" }}
            >
              <img
                src="https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800&auto=format&fit=crop&q=80"
                alt="Gaming setup at Pixel and Play"
                className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover opacity-80"
              />
              <div className="absolute bottom-3 left-3 right-3">
                <div className="bg-black/60 backdrop-blur-sm rounded-2xl px-3 py-1.5 inline-block">
                  <p className="text-white text-xs font-semibold">
                    &#127919; Pixel &amp; Play Arena
                  </p>
                  <p className="text-[#7EAEE8] text-xs">12 Active Gamers</p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex absolute -left-5 top-1/3 -translate-y-1/2 flex-col items-center bg-white rounded-2xl shadow-lg px-3 py-2">
              <span
                className="text-xl font-black"
                style={{
                  color: "#E8404D",
                  fontFamily: "'League Spartan', sans-serif",
                }}
              >
                300+
              </span>
              <span className="text-[10px] text-[#4A6BA3] font-semibold">
                Board Games
              </span>
            </div>
            <div className="hidden md:flex absolute -right-4 bottom-10 flex-col items-center bg-white rounded-2xl shadow-lg px-3 py-2">
              <span
                className="text-xl font-black"
                style={{
                  color: "#004AAD",
                  fontFamily: "'League Spartan', sans-serif",
                }}
              >
                0%
              </span>
              <span className="text-[10px] text-[#4A6BA3] font-semibold">
                Rage Level
              </span>
            </div>
          </div>
        </div>
      </div>

      <svg
        className="w-full mt-10 -mb-1"
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0,16 C300,32 900,0 1200,16 L1200,32 L0,32 Z" fill="#F5F8FF" />
      </svg>
    </section>
  );
}
