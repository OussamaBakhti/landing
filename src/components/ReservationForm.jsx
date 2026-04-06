import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// ---------------------------------------------------------------------------
// 🔑  EmailJS configuration
// Replace the placeholder values with your real EmailJS credentials, or
// expose them via .env:
//   VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
// ---------------------------------------------------------------------------
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

const OCCASIONS = [
  "Birthday Party",
  "Date Night",
  "Team Outing",
  "Casual Game Night",
  "Tournament",
  "Other",
];

const PREFERRED_TYPES = [
  { value: "board-games", label: "Board Games" },
  { value: "ps5-arena", label: "PS5 Arena" },
  { value: "both", label: "Both" },
];

const STATUS = {
  idle: "idle",
  sending: "sending",
  success: "success",
  error: "error",
};

export default function ReservationForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(STATUS.idle);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(STATUS.sending);
    setErrorMsg("");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus(STATUS.success);
      formRef.current.reset();
    } catch (err) {
      setStatus(STATUS.error);
      setErrorMsg(err?.text || "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="reserve" className="w-full px-4 sm:px-6 lg:px-8 pb-12">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-6">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "#E8404D" }}
          >
            Reserve a Spot
          </p>
          <h2
            className="text-2xl font-bold"
            style={{
              fontFamily: "'League Spartan', sans-serif",
              color: "#002D6B",
            }}
          >
            Join the Party
          </h2>
          <p className="text-[#4A6BA3] text-sm mt-1">
            The finest of all games is just one booking away as your best-ever
            friend.
          </p>
        </div>

        <div
          className="rounded-3xl p-6 shadow-md"
          style={{
            background: "linear-gradient(160deg, #002D6B 0%, #001A4D 100%)",
          }}
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            {/* Occasion */}
            <div>
              <label
                htmlFor="occasion"
                className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-1.5"
              >
                What's the Occasion?
              </label>
              <select
                id="occasion"
                name="occasion"
                required
                className="w-full bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] transition appearance-none cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled className="text-gray-900">
                  Select an occasion…
                </option>
                {OCCASIONS.map((o) => (
                  <option key={o} value={o} className="text-gray-900">
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Number of players */}
            <div>
              <label
                htmlFor="players"
                className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-1.5"
              >
                How Many Players?
              </label>
              <select
                id="players"
                name="players"
                required
                className="w-full bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] transition appearance-none cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled className="text-gray-900">
                  Select group size…
                </option>
                {[
                  "1 – Solo run",
                  "2 – Duo",
                  "3–4 Players",
                  "5–6 Players",
                  "7–10 Players",
                  "10+ Players",
                ].map((p) => (
                  <option key={p} value={p} className="text-gray-900">
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred type */}
            <div>
              <label className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-2">
                Preferred Type
              </label>
              <div className="flex gap-2 flex-wrap">
                {PREFERRED_TYPES.map(({ value, label }) => (
                  <label
                    key={value}
                    className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-full cursor-pointer has-[:checked]:bg-pink-500 has-[:checked]:border-pink-500 transition"
                  >
                    <input
                      type="radio"
                      name="preferred_type"
                      value={value}
                      className="sr-only"
                      required
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            {/* Preferred date */}
            <div>
              <label
                htmlFor="preferred_date"
                className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-1.5"
              >
                Preferred Date
              </label>
              <input
                id="preferred_date"
                type="date"
                name="preferred_date"
                required
                min={new Date().toISOString().split("T")[0]}
                className="w-full bg-white/10 text-white border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] transition [color-scheme:dark]"
              />
            </div>

            {/* Name and email for EmailJS template vars */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="from_name"
                  className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="from_name"
                  type="text"
                  name="from_name"
                  required
                  placeholder="Player 1"
                  className="w-full bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] transition"
                />
              </div>
              <div>
                <label
                  htmlFor="reply_to"
                  className="block text-xs font-semibold text-[#7EAEE8] uppercase tracking-wide mb-1.5"
                >
                  Email
                </label>
                <input
                  id="reply_to"
                  type="email"
                  name="reply_to"
                  required
                  placeholder="you@example.com"
                  className="w-full bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] transition"
                />
              </div>
            </div>

            {/* Success / Error feedback */}
            {status === STATUS.success && (
              <div className="bg-green-500/20 border border-green-400/40 rounded-xl px-4 py-3 text-center">
                <p className="text-green-300 text-sm font-semibold">
                  🎉 Your spot is confirmed! See you at the arena.
                </p>
              </div>
            )}
            {status === STATUS.error && (
              <div className="bg-red-500/20 border border-red-400/40 rounded-xl px-4 py-3 text-center">
                <p className="text-red-300 text-sm font-semibold">{errorMsg}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === STATUS.sending}
              className="w-full font-black text-white py-3.5 rounded-full shadow-lg transition-all hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
              style={{
                background: "linear-gradient(90deg, #E8404D, #E8404D)",
                fontFamily: "'League Spartan', sans-serif",
                fontSize: "0.95rem",
              }}
            >
              {status === STATUS.sending ? "Sending…" : "Confirm My Spot 🎮"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
