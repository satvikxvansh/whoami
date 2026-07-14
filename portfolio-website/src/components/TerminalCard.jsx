import { useEffect, useRef, useState } from "react";

/* ── Edit your details here ─────────────────────────────────────────────── */

const USER = "satvik";
const HOST = "portfolio";

const COMMANDS = [
  {
    cmd: "whoami",
    out: [
      { text: "Satvik Vansh — Aspiring Software Engineer", cls: "text-zinc-100 font-semibold" },
      { text: "DSA · full-stack · systems at scale", cls: "text-zinc-400" },
    ],
  },
  {
    cmd: "cat ./skills.json",
    out: [
      { text: "{", cls: "text-zinc-500" },
      { text: '  "frontend": ["React", "Next.js", "Tailwind"],', cls: "text-sky-400" },
      { text: '  "backend":  ["Node.js", "Express.js", "PostgreSQL"],', cls: "text-emerald-400" },
      { text: '  "competitive-programming":   ["Leetcode", "Codeforces", "CodeChef"]', cls: "text-amber-400" },
      { text: "}", cls: "text-zinc-500" },
    ],
  },
  {
    cmd: "git log --oneline -3",
    out: [
      { text: "a1f9e2c shipped payments engine (+$18M ARR)", cls: "text-zinc-300" },
      { text: "7c42b0d cut deploy time 40min → 90s", cls: "text-zinc-300" },
      { text: "3e88d1a rebuilt analytics, -62% latency", cls: "text-zinc-300" },
    ],
  },
  {
    cmd: "curl -s satvikvansh.dev/contact",
    out: [
      { text: "  email    satvikvansh@gmail.com", cls: "text-zinc-300" },
      { text: "  github   github.com/satvikxvansh", cls: "text-zinc-300" },
      { text: "  status   open to opportunities ●", cls: "text-emerald-400" },
    ],
  },
];

/* ── Timing (ms) ────────────────────────────────────────────────────────── */

const TYPE_SPEED = 55;      // per character while typing a command
const LINE_DELAY = 120;     // between output lines appearing
const PAUSE_AFTER = 1600;   // pause after a command's output finishes
const RESTART_DELAY = 2600; // pause before the loop restarts

/* ── Component ──────────────────────────────────────────────────────────── */

export default function TerminalCard() {
  // history = fully finished blocks; typing = command text being typed now
  const [history, setHistory] = useState([]);
  const [typing, setTyping] = useState("");
  const [outLines, setOutLines] = useState(0); // visible output lines of current block
  const [cmdIndex, setCmdIndex] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | printing | pausing
  const bodyRef = useRef(null);

  // Respect reduced motion: render everything statically.
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const current = COMMANDS[cmdIndex % COMMANDS.length];
    let t;

    if (phase === "typing") {
      if (typing.length < current.cmd.length) {
        t = setTimeout(
          () => setTyping(current.cmd.slice(0, typing.length + 1)),
          TYPE_SPEED
        );
      } else {
        t = setTimeout(() => setPhase("printing"), 250);
      }
    } else if (phase === "printing") {
      if (outLines < current.out.length) {
        t = setTimeout(() => setOutLines((n) => n + 1), LINE_DELAY);
      } else {
        t = setTimeout(() => setPhase("pausing"), PAUSE_AFTER);
      }
    } else if (phase === "pausing") {
      const isLast = cmdIndex % COMMANDS.length === COMMANDS.length - 1;
      t = setTimeout(() => {
        setHistory((h) => {
          const next = [...h, current];
          // keep the window tidy: after a full loop, start fresh
          return isLast ? [] : next;
        });
        setTyping("");
        setOutLines(0);
        setCmdIndex((i) => i + 1);
        setPhase("typing");
      }, isLast ? RESTART_DELAY : 150);
    }

    return () => clearTimeout(t);
  }, [phase, typing, outLines, cmdIndex, reduce]);

  // Auto-scroll to bottom as new lines appear.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [typing, outLines, history]);

  const current = COMMANDS[cmdIndex % COMMANDS.length];

  const Prompt = () => (
    <span className="shrink-0 select-none">
      <span className="text-emerald-400">{USER}</span>
      <span className="text-zinc-600">@</span>
      <span className="text-sky-400">{HOST}</span>
      <span className="text-zinc-600"> ~ </span>
      <span className="text-fuchsia-400">❯</span>{" "}
    </span>
  );

  const Block = ({ cmd, out, partialOut }) => (
    <div className="mb-3">
      <div className="flex flex-wrap">
        <Prompt />
        <span className="text-zinc-100">{cmd}</span>
      </div>
      {(partialOut ?? out).map((line, i) => (
        <div key={i} className={`pl-2 ${line.cls}`}>
          {line.text}
        </div>
      ))}
    </div>
  );

  return (
    /* ── outer glow wrapper ── */
    <div className="group relative w-full max-w-xl">
      {/* ambient gradient glow behind the card */}
      <div
        aria-hidden
        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/40 via-fuchsia-500/30 to-emerald-500/40 blur-xl opacity-60 transition-opacity duration-500 group-hover:opacity-90"
      />

      {/* card */}
      <div className="relative rounded-2xl border border-white/10 bg-[#0d0d10]/95 shadow-2xl shadow-black/60 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
        {/* title bar */}
        <div className="flex items-center gap-2 rounded-t-2xl border-b border-white/5 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-[0_0_6px_#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e] shadow-[0_0_6px_#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-[0_0_6px_#28c840]" />
          <span className="ml-3 flex items-center gap-2 text-xs text-zinc-500">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 17l6-5-6-5M12 19h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {USER}@{HOST}: ~/about-me
          </span>
          {/* live badge */}
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE
          </span>
        </div>

        {/* scanline overlay for CRT vibe */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px)",
          }}
        />

        {/* terminal body */}
        <div
          ref={bodyRef}
          className="h-72 overflow-y-auto scroll-smooth px-4 py-4 font-mono text-[13px] leading-relaxed [scrollbar-width:thin] [scrollbar-color:#3f3f46_transparent]"
        >
          {reduce ? (
            // Static render for prefers-reduced-motion
            COMMANDS.map((b, i) => <Block key={i} cmd={b.cmd} out={b.out} />)
          ) : (
            <>
              {history.map((b, i) => (
                <Block key={i} cmd={b.cmd} out={b.out} />
              ))}

              {/* current line being typed / printed */}
              <div className="mb-3">
                <div className="flex flex-wrap">
                  <Prompt />
                  <span className="text-zinc-100">{typing}</span>
                  {phase === "typing" && (
                    <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-emerald-400" />
                  )}
                </div>
                {phase !== "typing" &&
                  current.out.slice(0, outLines).map((line, i) => (
                    <div key={i} className={`pl-2 ${line.cls}`}>
                      {line.text}
                    </div>
                  ))}
                {phase === "pausing" && (
                  <div className="mt-2 flex">
                    <Prompt />
                    <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-emerald-400" />
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* status bar */}
        <div className="flex items-center justify-between rounded-b-2xl border-t border-white/5 bg-white/[0.02] px-4 py-2 font-mono text-[10px] text-zinc-600">
          <span>zsh · node v20</span>
          <span className="flex items-center gap-3">
            <span className="text-emerald-500">✓ 0 errors</span>
            <span>UTF-8</span>
          </span>
        </div>
      </div>
    </div>
  );
}
