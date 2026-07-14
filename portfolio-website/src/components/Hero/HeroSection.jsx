import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";

// ── Rotating roles typewriter hook ───────────────────────────────
const ROLES = ["React.js", "Node.js", "responsive UI", "scalable web apps"];

function useTypewriter(words, typing = 90, deleting = 45, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) {
      t = setTimeout(() => setDel(true), pause);
    } else if (del && text === "") {
      setDel(false);
      setI((p) => p + 1);
    } else {
      t = setTimeout(
        () => {
          setText((prev) =>
            del ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        del ? deleting : typing
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words, typing, deleting, pause]);

  return text;
}

export default function HeroSection() {
  const typed = useTypewriter(ROLES);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      className="relative font-inter min-h-screen w-full overflow-hidden text-white antialiased"
    >
      {/* ── Content ─────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center gap-12 px-6 pt-32 pb-16 lg:flex-row lg:justify-between lg:pt-24">
        {/* LEFT: copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl text-center lg:text-left"
        >
          {/* availability badge */}
          <motion.div variants={item} className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-300 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for hire
            </span>
          </motion.div>

          {/* greeting */}
          <motion.p
            variants={item}
            className="mt-6 text-lg font-medium text-zinc-400"
          >
            Hi there, I&apos;m
          </motion.p>

          {/* name */}
          <motion.h1
            variants={item}
            className="mt-2 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Satvik{" "}
              Vansh
            </span>
            <span className="text-yellow-300">.</span>
          </motion.h1>

          {/* rotating role */}
          <motion.div
            variants={item}
            className="mt-4 flex h-9 items-center justify-center gap-2 text-xl font-semibold text-zinc-300 sm:text-2xl lg:justify-start"
          >
            <span className="text-zinc-500">Building with</span>
            <span className="text-yellow-300">
              {typed}
              <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-emerald-400 align-middle">
                &nbsp;
              </span>
            </span>
          </motion.div>

          {/* description */}
          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 lg:mx-0 sm:text-lg"
          >
            Full-Stack Developer crafting scalable web solutions and clean,
            responsive interfaces. I turn complex problems into fast, elegant
            products — and I&apos;m open to challenging development roles.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start"
          >
            <motion.a
              href="#resume"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_-6px_rgba(16,185,129,0.6)] transition-colors hover:bg-emerald-400"
            >
              <FileText className="h-5 w-5" />
              Find my Resume
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-white/5 px-7 py-3.5 font-semibold text-zinc-100 backdrop-blur transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
            >
              <Mail className="h-5 w-5" />
              Contact Me
            </motion.a>
          </motion.div>

          {/* socials */}
          <motion.div
            variants={item}
            className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
          >
            {[
              { Icon: Github, href: "https://github.com" },
              { Icon: Linkedin, href: "https://linkedin.com" },
              { Icon: Twitter, href: "https://twitter.com" },
            ].map(({ Icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: floating terminal / code card */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md lg:max-w-lg"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-2xl border border-zinc-800 bg-zinc-950/80 shadow-2xl shadow-emerald-500/5 backdrop-blur"
          >
            {/* glow ring */}
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-emerald-500/20 to-transparent opacity-30 backdrop-blur-md shadow-md"/>

            {/* title bar */}
            <div className="relative flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-2 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                developer.js
              </span>
            </div>

            {/* code body */}
            <div className="relative space-y-1.5 p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-emerald-400">developer</span>{" "}
                <span className="text-zinc-500">=</span>{" "}
                <span className="text-zinc-500">{"{"}</span>
              </p>
              <p className="pl-5">
                <span className="text-sky-300">name</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-amber-300">&apos;Satvik Vansh&apos;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-5">
                <span className="text-sky-300">role</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-amber-300">&apos;Full Stack Dev&apos;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-5">
                <span className="text-sky-300">stack</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-zinc-500">[</span>
                <span className="text-amber-300">&apos;React&apos;</span>
                <span className="text-zinc-500">,</span>{" "}
                <span className="text-amber-300">&apos;Node&apos;</span>
                <span className="text-zinc-500">,</span>{" "}
                <span className="text-amber-300">&apos;Tailwind&apos;</span>
                <span className="text-zinc-500">],</span>
              </p>
              <p className="pl-5">
                <span className="text-sky-300">available</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-emerald-400">true</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p>
                <span className="text-zinc-500">{"}"}</span>
                <span className="text-zinc-500">;</span>
              </p>
            </div>

            {/* tech chips */}
            <div className="relative flex flex-wrap gap-2 border-t border-zinc-800 px-5 py-4">
              {["React.js", "Node.js", "JavaScript", "Tailwind CSS", "REST APIs"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-600 lg:flex"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-zinc-700 p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
          />
        </div>
      </motion.div>
    </section>
  );
}