const navLinks = [
  { label: "Board Games", href: "#" },
  { label: "PS5 Arena", href: "#" },
];

export default function Header({ onOpenMenu }) {
  return (
    <header className="sticky top-0 z-50 bg-[#EEF4FF] border-b border-[#CCE0FF] shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex items-center flex-shrink-0">
          <img src="/favicon.svg" alt="Pixel & Play" className="h-45" />
        </a>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Site navigation"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold transition-colors hover:text-[#E8404D]"
              style={{
                color: "#002D6B",
                fontFamily: "'League Spartan', sans-serif",
              }}
            >
              {label}
            </a>
          ))}
          <button
            onClick={onOpenMenu}
            className="text-sm font-semibold transition-colors hover:text-[#E8404D] cursor-pointer"
            style={{
              color: "#002D6B",
              fontFamily: "'League Spartan', sans-serif",
              background: "none",
              border: "none",
              padding: 0,
            }}
          >
            Menu
          </button>
        </nav>

        {/* CTA */}
        <a
          href="#reserve"
          className="text-sm font-bold text-white px-5 py-2 rounded-full transition-opacity hover:opacity-90 active:scale-95 flex-shrink-0"
          style={{
            backgroundColor: "#E8404D",
            fontFamily: "'League Spartan', sans-serif",
          }}
        >
          Join the Play
        </a>
      </div>
    </header>
  );
}
