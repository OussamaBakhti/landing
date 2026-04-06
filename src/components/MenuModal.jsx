import { useEffect, useState, useCallback } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Use the bundled worker from the package
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function MenuModal({ open, onClose }) {
  const [numPages, setNumPages] = useState(null);
  const [pageWidth, setPageWidth] = useState(600);
  const [renderedPages, setRenderedPages] = useState({});

  // Calculate page width based on panel width
  const panelRef = useCallback((node) => {
    if (!node) return;
    const update = () => setPageWidth(Math.min(node.clientWidth - 32, 800));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    /* Backdrop — always in DOM, hidden when closed so PDF stays loaded */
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
      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-3xl flex flex-col rounded-3xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: "#002D6B", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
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
              ⬇ Save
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

        {/* Scrollable PDF pages */}
        <div className="overflow-y-auto flex-1 flex flex-col items-center py-4 gap-4 px-4">
          <Document
            file="/menu.pdf"
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
            loading={null}
            error={
              <p
                className="text-white/60 text-sm py-12"
                style={{ fontFamily: "'League Spartan', sans-serif" }}
              >
                Could not load menu.
              </p>
            }
          >
            {Array.from({ length: numPages || 0 }, (_, i) => {
              const pageNum = i + 1;
              const isReady = renderedPages[pageNum];
              return (
                <div
                  key={pageNum}
                  style={{
                    width: pageWidth,
                    // Show a brand-blue skeleton while the canvas is painting
                    minHeight: isReady
                      ? undefined
                      : Math.round(pageWidth * 1.414),
                    backgroundColor: isReady ? "transparent" : "#001A4D",
                    borderRadius: "0.75rem",
                    overflow: "hidden",
                    transition: "opacity 0.25s ease",
                    opacity: isReady ? 1 : 0,
                  }}
                >
                  <Page
                    pageNumber={pageNum}
                    width={pageWidth}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    onRenderSuccess={() =>
                      setRenderedPages((prev) => ({ ...prev, [pageNum]: true }))
                    }
                  />
                </div>
              );
            })}
          </Document>
        </div>
      </div>
    </div>
  );
}
