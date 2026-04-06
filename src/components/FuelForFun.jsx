export default function FuelForFun({ onOpenMenu }) {
  return (
    <section id="menu" className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="mb-8 md:flex md:items-end md:justify-between">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "#E8404D" }}
            >
              Eat &amp; Drink
            </p>
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{
                fontFamily: "'League Spartan', sans-serif",
                color: "#002D6B",
              }}
            >
              Fuel for the Fun
            </h2>
            <p className="text-[#4A6BA3] text-sm mt-1 max-w-md">
              No gimmick. No fuss. We serve "Gamer Fuel" lattes and artisanal
              coffee drinks that keep your controller instincts sharp.
            </p>
          </div>
          <button
            onClick={onOpenMenu}
            className="mt-4 md:mt-0 flex-shrink-0 font-bold text-sm text-white px-6 py-3 rounded-full shadow-md transition-all hover:opacity-90 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: "#E8404D",
              fontFamily: "'League Spartan', sans-serif",
              border: "none",
            }}
          >
            ☕ View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
