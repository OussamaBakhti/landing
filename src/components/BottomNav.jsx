const navItems = [
  { label: "Home", icon: "🏠", href: "#" },
  { label: "Events", icon: "🎲", href: "#reserve" },
  { label: "Food", icon: "☕", href: "#menu" },
  { label: "Community", icon: "👥", href: "#" },
];

export default function BottomNav() {
  return (
    <nav
      className="sticky bottom-0 z-50 max-w-md mx-auto md:hidden"
      aria-label="Main navigation"
    >
      <div
        className="mx-4 mb-4 rounded-2xl shadow-xl border border-white/60 flex items-center justify-around py-3 px-2"
        style={{
          backgroundColor: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
        }}
      >
        {navItems.map(({ label, icon, href }, i) => (
          <a
            key={label}
            href={href}
            className="flex flex-col items-center gap-0.5 px-3 group"
          >
            <span className="text-xl leading-none group-hover:scale-110 transition-transform">
              {icon}
            </span>
            <span
              className="text-[10px] font-bold"
              style={{
                color: i === 0 ? "#E8404D" : "#4A6BA3",
                fontFamily: "'League Spartan', sans-serif",
              }}
            >
              {label}
            </span>
            {i === 0 && (
              <span
                className="w-1 h-1 rounded-full mt-0.5"
                style={{ backgroundColor: "#E8404D" }}
              />
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}
