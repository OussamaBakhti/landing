import { useEffect } from "react";

export default function MenuModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // List of image paths in /public
  const pages = [
    "/menu_page1.png",
    "/menu_page2.png",
    "/menu_page3.png",
    "/menu_page4.png",
    "/menu_page5.png",
    "/menu_page6.png",
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundColor: "rgba(0,29,107,0.80)",
        backdropFilter: "blur(6px)",
        display: open ? "flex" : "none",
      }}
      onClick={onClose}
      role="dialog"
      aria-modal={open}
      aria-label="Food & Drinks Menu"
    >
      <div
        className="relative w-full max-w-3xl flex flex-col rounded-3xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: "#002D6B", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b shrink-0"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">☕</span>
            <span
              className="font-bold text-white text-base"
              style={{ fontFamily: "'League Spartan', sans-serif" }}
            >
              Pixel &amp; Play — Menu
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/menu.pdf"
              download="PixelAndPlay-Menu.pdf"
              className="text-xs font-semibold text-white/70 hover:text-white px-3 py-1.5 rounded-full border border-white/20 hover:border-white/50 transition"
              style={{ fontFamily: "'League Spartan', sans-serif" }}
            >
              ⬇ Save PDF
            </a>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable images */}
        <div className="overflow-y-auto flex-1 flex flex-col items-center py-4 gap-4 px-4">
          {pages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Menu page ${i + 1}`}
              className="rounded-lg shadow-md w-full max-w-[800px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
