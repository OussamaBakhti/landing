/**
 * Lightweight colored accent bar used between sections.
 * @param {string} color - hex background color
 * @param {string} label - optional short label displayed inside
 */
export default function SectionDivider({ color = "#E8404D", label }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <div
        className="h-1.5 rounded-full w-16 mx-auto mb-1"
        style={{ backgroundColor: color }}
      />
      {label && (
        <p
          className="text-center text-[10px] font-bold uppercase tracking-widest"
          style={{ color, fontFamily: "'League Spartan', sans-serif" }}
        >
          {label}
        </p>
      )}
    </div>
  );
}
