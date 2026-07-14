import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// slow, cinematic easing reused everywhere
const EASE = [0.22, 1, 0.36, 1];

// ── Live IST clock ───────────────────────────────────────────────
function useISTClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Navbar() {
  const time = useISTClock();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  // solidify glass on scroll — cinematic
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 font-inter"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.nav
          animate={{
            backgroundColor: scrolled
              ? "rgba(10,10,10,0.55)"
              : "rgba(255,255,255,0.03)",
            borderColor: scrolled
              ? "rgba(16,185,129,0.18)"
              : "rgba(255,255,255,0.08)",
          }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-4 flex items-center justify-between rounded-2xl border px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:px-6"
        >
          {/* Brand — Space Grotesk */}
          <a
            href="#home"
            className="font-space text-lg font-bold tracking-tight text-white"
          >
            Satvik Vansh<span className="text-yellow-400">.</span>
          </a>

          {/* Desktop links with sliding glass indicator */}
          <ul
            className="relative hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link, i) => (
              <li key={link.label} className="relative">
                <a
                  href={link.href}
                  onMouseEnter={() => setHovered(i)}
                  className="relative z-10 block rounded-xl px-4 py-2 text-sm text-zinc-300 transition-colors duration-500 hover:text-white"
                >
                  {link.label}
                </a>
                {hovered === i && (
                  <motion.span
                    layoutId="nav-glass"
                    transition={{ duration: 0.55, ease: EASE }}
                    className="absolute inset-0 z-0 rounded-xl border border-white/10 bg-white/5"
                  />
                )}
              </li>
            ))}
          </ul>

          {/* Right cluster: clock + theme toggle + mobile menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* IST clock */}
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-xl sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(16,185,129,0.6)]" />
              <span className="font-space text-xs tracking-wider text-zinc-400">
                IST
              </span>
              <span className="font-space text-xs tabular-nums text-zinc-200">
                {time}
              </span>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 backdrop-blur-xl md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile glass menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col p-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.06 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-zinc-300 transition-colors duration-500 hover:bg-white/5 hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <div className="mt-1 flex items-center gap-2 border-t border-white/10 px-4 py-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-space text-xs tracking-wider text-zinc-400">
                  IST {time}
                </span>
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}