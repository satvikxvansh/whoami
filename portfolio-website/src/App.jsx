import './App.css'
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
} from "framer-motion";
import { CiGlobe } from 'react-icons/ci'
import { FaGithub } from 'react-icons/fa'
import TerminalCard from './components/TerminalCard';
import { CursorTooltip } from './components/Tooltip';
import BorderGlow from './components/BorderGlow';
import SpotlightCard from './components/SpotlightCard';

/* ==========================================================================
   1. CONTENT — edit this object to personalize the site
   ========================================================================== */
const DATA = {
  name: "Satvik Vansh",
  role: "Senior Software Engineer",
  tagline: "Software engineer. Problem solver. Builder.",
  // Rotating phrases for the typewriter effect in the hero.
  typewriter: [
    "full-stack products.",
    "resilient backends.",
    "delightful interfaces.",
    "systems at scale.",
  ],
  email: "hello@alexrivera.dev",
  location: "San Francisco, CA",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/satvikxvansh", handle: "@satvikxvansh" },
    { label: "LinkedIn", href: "https://linkedin.com/satvik-vansh", handle: "/in/satvik-vansh" },
    { label: "X", href: "https://x.com/satvikvansh", handle: "@satvikvansh" },
    { label: "Read.cv", href: "https://drive.google.com/file/d/1LeLq59Uku58oaQ9z7X1FJZSOr1KH2xgr/view?usp=drive_link", handle: "/satvikxvansh" },
  ],
  about: [
    "Full-stack engineer with 6+ years designing and shipping scalable systems that serve millions of users.",
    "I specialize in React, Node.js, and cloud-native architecture — turning ambiguous problems into fast, reliable, well-crafted products.",
    "I care deeply about performance, developer experience, and the small details that make software feel effortless.",
  ],
  stats: [
    { value: "6+", label: "Years shipping" },
    { value: "40M+", label: "Users served" },
    { value: "99.98%", label: "Uptime held" },
    { value: "120+", label: "PRs / quarter" },
  ],
  skills: [
    {
      group: "Languages",
      items: ["C++", "Java", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Framer Motion", "Tailwind", "Redux"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express.js", "MongoDB", "GraphQL", "Redis", "REST APIs", "JWT / OAuth"],
    },
    {
      group: "Tools",
      items: ["Git", "Figma", "GitHub", "Postman", "VSCode", "Vercel"],
    },
    {
      group: "CS Fundamentals",
      items: ["Data Structures & Algorithms", "Operating Systems", "DBMS  ", "OOP", "System Design", "Computer Networks"],
    },
  ],
  projects: [
    {
      title: "Helios Analytics",
      blurb:
        "Real-time analytics platform ingesting 2B events/day with sub-second dashboards.",
      stack: ["Next.js", "Go", "ClickHouse", "Kafka"],
      demo: "#",
      code: "#",
      accentFrom: "#3B82F6",
      accentTo: "#8B5CF6",
    },
    {
      title: "Nimbus Deploy",
      blurb:
        "One-click infra platform that cut deploy times from 40 minutes to 90 seconds.",
      stack: ["React", "Node.js", "Terraform", "AWS"],
      demo: "#",
      code: "#",
      accentFrom: "#10B981",
      accentTo: "#3B82F6",
    },
    {
      title: "Loom Editor",
      blurb:
        "Collaborative rich-text editor with CRDT sync and offline-first support.",
      stack: ["TypeScript", "WebSockets", "Yjs", "Postgres"],
      demo: "#",
      code: "#",
      accentFrom: "#F59E0B",
      accentTo: "#EF4444",
    },
    {
      title: "Atlas Search",
      blurb:
        "Semantic search engine over 50M docs with 30ms p99 vector retrieval.",
      stack: ["Python", "FastAPI", "pgvector", "Redis"],
      demo: "#",
      code: "#",
      accentFrom: "#8B5CF6",
      accentTo: "#EC4899",
    },
  ],
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Vercel",
      period: "2023 — Present",
      points: [
        "Led the rebuild of the edge analytics pipeline, cutting query latency by 62%.",
        "Mentored 4 engineers and owned the frontend performance roadmap.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Stripe",
      period: "2021 — 2023",
      points: [
        "Shipped the payments retry engine recovering $18M+ in annual revenue.",
        "Drove adoption of typed API clients across 12 internal teams.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Airbnb",
      period: "2019 — 2021",
      points: [
        "Built the host onboarding funnel, lifting activation by 14%.",
        "Migrated a legacy monolith service to a resilient microservice.",
      ],
    },
  ],
  // Faux contribution/activity data — wire up to real APIs when ready.
  github: {
    handle: "alexrivera",
    stats: [
      { value: "1.2k", label: "Contributions this year" },
      { value: "148", label: "Repositories" },
      { value: "3.4k", label: "Stars earned" },
    ],
  },
  leetcode: {
    handle: "alexrivera",
    solved: 742,
    total: 3200,
    breakdown: [
      { label: "Easy", value: 220, total: 850, color: "#10B981" },
      { label: "Medium", value: 410, total: 1750, color: "#F59E0B" },
      { label: "Hard", value: 112, total: 600, color: "#EF4444" },
    ],
    streak: 128,
  },
};

const projects = [
  {
    id: 1,
    title: "Codefolio",
    description:
      "Engineered a centralized dashboard using React.js and Express.js to aggregate real-time statistics from various coding platforms via RESTful APIs, reducing profile tracking time by 40%. Implemented a robust security layer using JSON Web Tokens (JWT) and Protected Routes, ensuring secure user sessions and data integrity for personalized dashboard views. Developed a responsive React-based frontend with dynamic content rendering, improving user navigation and enabling faster access to curated coding resources.",
    tags: ["React.js", "Express.js", "Node.js", "MongoDB", "REST APIs", "JWT", "Git"],
    github: "https://github.com/satvikxvansh/codefolio",
    live: "https://getcodefolio.vercel.app/",
    image: "/pr3.png",
  },
  {
    id: 2,
    title: "CanteenIQ - Smart Mess Management",
    description:
      "Created a full-stack Smart Mess Management System using React, Node.js, Flask, MongoDB, and Machine Learning models for attendance prediction, food waste analysis, and financial optimization. Reduced hostel food wastage from 18% to 10%, achieving 44.4% waste reduction through predictive analytics. Optimized meal preparation processes, enabling annual savings exceeding Rs. 4 lakh through data-driven resource management.",
    tags: ["React", "Express.js", "Flask", "MongoDB", "JWT", "scikit-learn", "pandas"],
    github: "https://github.com/satvikxvansh/smart-mess-management",
    live: "https://getcanteeniq.vercel.app/",
    image: "/pr4.png",
  },
  {
    id: 3,
    title: "Graph Visualizer",
    description:
      "A React Graph Visualizer for adjacency matrices/lists, cutting manual plotting time by 85%. Uses react-force-graph for real-time rendering of 1,000+ nodes/edges, with a responsive UI, achieving 100% cross-device compatibility and improved learning efficiency.",
    tags: ["React", "TailwindCSS", "react-force-graph"],
    github: "https://github.com/satvikxvansh/graph-visualizer",
    live: "https://visualizegraphs.vercel.app",
    image: "/pr2.png",
  },
  {
    id: 4,
    title: "Secure Password Generator",
    description:
      "A customizable password generator in React with selectable character sets (alphabets, numbers, symbols), improving user control and boosting password strength by 80% compared to static generators.",
    tags: ["React", "TailwindCSS"],
    github: "https://github.com/satvikxvansh/password-generator",
    live: "",
    image: "/pr1.png",
  },
];
/* ==========================================================================
   2. SMALL UTILITIES
   ========================================================================== */

// Deterministic pseudo-random generator so the contribution grid is stable
// between server and client renders (avoids hydration mismatch).
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}



const EASE = [0.22, 1, 0.36, 1];

// Shared reveal-on-scroll wrapper.
function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/* ==========================================================================
   3. CUSTOM CURSOR (glow dot + trailing ring)
   ========================================================================== */

function CustomCursor() {
  const reduce = useReducedMotion();
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 500, damping: 40, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 500, damping: 40, mass: 0.6 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduce) return;
    // Skip custom cursor on touch devices.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const over = (e) => {
      const t = e.target;
      setHovering(
        !!t.closest("a, button, [data-cursor='hover'], input, textarea")
      );
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [dotX, dotY, reduce, visible]);

  if (reduce) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="cursor-ring"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.8 : 1,
        }}
      />
      <motion.div
        aria-hidden
        className="cursor-dot"
        style={{ x: dotX, y: dotY, opacity: visible ? 1 : 0 }}
      />
    </>
  );
}

/* ==========================================================================
   4. PRELOADER (logo mark + counter, ~1.5s)
   ========================================================================== */

function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      onDone();
      return;
    }
    let raf;
    const start = performance.now();
    const duration = 1500;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, onDone]);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: EASE } }}
    >
      <div className="preloader-inner ">
        <motion.div
          className="logo-mark justify-center items-center"
          initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <svg viewBox="4 0 58 48" width="85" height="65" aria-hidden>
            <motion.path
              d="M34 11 C30 6.5, 17 6.5, 14.5 13 C12 19.5, 18.5 22, 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
            <motion.path
              d="M24 24 C29.5 26, 36 28.5, 33.5 35 C31 41.5, 18 41.5, 14 37"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
            />
            <motion.path
              d="M39 9 L46.5 39"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
            <motion.path
              d="M46.5 39 L54 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
            />
          </svg>
        </motion.div>
        <div className="preloader-count">{count}</div>
      </div>
      <motion.div
        className="preloader-bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: count / 100 }}
        transition={{ ease: "linear" }}
      />
    </motion.div>
  );
}

/* ==========================================================================
   5. MAGNETIC BUTTON (follows cursor within its bounds)
   ========================================================================== */

function Magnetic({ children, className = "", strength = 0.4, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const relX = e.clientX - (r.left + r.width / 2);
    const relY = e.clientY - (r.top + r.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.94 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/* ==========================================================================
   6. HERO
   ========================================================================== */

function useTypewriter(words, { typeSpeed = 70, deleteSpeed = 40, hold = 1400 } = {}) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0]);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | holding | deleting

  useEffect(() => {
    if (reduce) return; // static first word when motion reduced
    let t;
    const current = words[i % words.length];

    if (phase === "typing") {
      if (text.length < current.length) {
        t = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          typeSpeed
        );
      } else {
        t = setTimeout(() => setPhase("holding"), hold);
      }
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("deleting"), 100);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        t = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
      } else {
        setI((v) => v + 1);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, i, words, typeSpeed, deleteSpeed, hold, reduce]);

  return reduce ? words[0] : text;
}

function Hero({ ready }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const spotX = useMotionValue(-500);
  const spotY = useMotionValue(-500);
  const typed = useTypewriter(DATA.typewriter);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onMove = useCallback(
    (e) => {
      const r = sectionRef.current?.getBoundingClientRect();
      if (!r) return;
      spotX.set(e.clientX - r.left);
      spotY.set(e.clientY - r.top);
    },
    [spotX, spotY]
  );

  // Staggered load container.
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 34 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      onMouseMove={onMove}
      aria-label="Introduction"
    >
      {/* Cursor spotlight */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="hero-spotlight"
          style={{ x: spotX, y: spotY }}
        />
      )}

      {/* Animated gradient mesh */}
      <motion.div aria-hidden className="hero-mesh" style={{ y: yParallax }}>
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </motion.div>

      <motion.div className="items-center justify-center gap-10 md:gap-16 w-full grid md:grid-cols-2 max-w-[85%]">
        <motion.div
          className="hero-content  relative z-[2] max-w-[620px] text-left flex-1"
          style={{ opacity: reduce ? 1 : heroFade }}
          variants={container}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.p className="hero-eyebrow" variants={item}>
            <span className="pulse-dot" /> Available for SDE internships & roles — {DATA.location}
          </motion.p>

          <motion.h1 className="hero-title font-bold text-[clamp(48px,9vw,96px)] leading-[0.98] tracking-[-0.045em] bg-[linear-gradient(180deg,#fff_30%,#b8b8be)] bg-clip-text text-transparent" variants={item}>
            Hi, I'm <br />
            {DATA.name}.
          </motion.h1>

          <motion.p className="hero-typeline" variants={item}>
            I build&nbsp;
            <span className="type-target">
              {typed}
              {!reduce && <span className="caret" aria-hidden />}
            </span>
          </motion.p>

          <motion.p className="hero-sub" variants={item}>
            {DATA.tagline}
          </motion.p>

          <motion.div className="hero-cta flex gap-4 justify-start flex-wrap mt-10" variants={item}>
            <Magnetic
              className="btn btn-primary"
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>View Work</span>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Magnetic>
            <Magnetic
              className="btn btn-ghost"
              strength={0.25}
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Get in touch</span>
            </Magnetic>
          </motion.div>
        </motion.div>
        <motion.div className="z-[2] flex-1 flex justify-center">
          <TerminalCard />
        </motion.div>
      </motion.div>


      <motion.a
        href="#about"
        className="scroll-hint"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span className="scroll-hint-track">
          <span className="scroll-hint-thumb" />
        </span>
        Scroll
      </motion.a>
    </section>
  );
}

/* ==========================================================================
   7. SECTION HEADER
   ========================================================================== */

function SectionHeader({ index, kicker, title }) {
  return (
    <Reveal className="section-head">
      <span className="section-index">{index}</span>
      <span className="section-kicker">{kicker}</span>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  );
}

/* ==========================================================================
   8. ABOUT
   ========================================================================== */

function About() {
  return (
    <section id="about" className="section">
      <SectionHeader index="01" kicker="About" title="Engineering with intent." />
      <div className="about-grid">
        <div className="about-copy">
          {DATA.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? "about-lead" : ""}>{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="about-stats">
          {DATA.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   9. SKILLS
   ========================================================================== */

function Skills() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", damping: 25, stiffness: 200 },
    },
  };
  return (
    <section id="skills" className="section">
      <SectionHeader index="02" kicker="Capabilities" title="The stack I reach for." />
      <div className="skills-grid">
        {DATA.skills.map((cat, ci) => (
          <Reveal key={cat.group} delay={ci * 0.06} className="skill-card">
            <div className="skill-card-head">
              <span className="skill-group">{cat.group}</span>
              <span className="skill-count">{cat.items.length}</span>
            </div>
            <ul className="tag-cloud">
              {cat.items.map((s) => (
                <li key={s} className="tag" data-cursor="hover">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   10. PROJECTS
   ========================================================================== */

function ProjectCard({ p, i }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={(i % 2) * 0.08} className="project-cell">
      <motion.article
        ref={ref}
        className="project-card"
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
        data-cursor="hover"
      >
        <div
          className="project-preview"
          style={{
            background: `radial-gradient(120% 120% at 20% 10%, ${p.accentFrom}33, transparent 60%), radial-gradient(120% 120% at 90% 90%, ${p.accentTo}33, transparent 55%)`,
          }}
        >
          <div
            className="project-orb"
            style={{
              background: `conic-gradient(from 180deg, ${p.accentFrom}, ${p.accentTo}, ${p.accentFrom})`,
            }}
          />
          <span className="project-index">0{i + 1}</span>
        </div>

        <div className="project-body">
          <h3 className="project-title">{p.title}</h3>
          <p className="project-blurb">{p.blurb}</p>
          <ul className="project-stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="project-links">
            <a href={p.demo} className="project-link" target="_blank" rel="noreferrer">
              Live demo
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                <path
                  d="M7 17 17 7M9 7h8v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href={p.code} className="project-link muted" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeader index="03" kicker="Selected work" title="Things I've shipped." />
      {/* List */}
        <div className='flex flex-col items-center justify-around gap-10 font-inter'>

          {projects.map(({ title, description, tags, github, live, image }, i) => (
            <Reveal delay={(i % 2) * 0.08} className="project-cell">
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1}
              coneSpread={25}
              animated={false}
              colors={['#a7f3d0', '#a7f3d0', '#a7f3d0']}
            >
              <SpotlightCard className="project-card" spotlightColor="rgba(175, 255, 175, 0.1)">
                <div className="flex-3 flex flex-col gap-5 p-12">
                  <div>
                    <p className="project-title">
                      {title}
                    </p>
                  </div>
                  <div>
                    <p className="project-blurb">
                      {description}
                    </p>
                  </div>
                  <div>
                    <ul className="project-stack">
                      {tags.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-links">
                    {live &&
                    <a href={live} className="project-link" target="_blank" rel="noreferrer">
                      Live demo
                      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                        <path
                          d="M7 17 17 7M9 7h8v8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                    }
                    <a href={github} className="project-link muted" target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </div>
                </div>
                <div className="z-[2] flex-2 ml-0 m-5">
                  <img src={image} className="h-full object-cover rounded-3xl shadow-xl/20" alt={title} />
                </div>
              </SpotlightCard>
            </BorderGlow>
          </Reveal>
          ))}
        </div>
    </section>
  );
}

/* ==========================================================================
   11. ACTIVITY — GitHub contribution grid + LeetCode progress
   ========================================================================== */

function ContributionGrid() {
  // 53 weeks x 7 days deterministic heatmap.
  const cells = useMemo(() => {
    const rand = seeded(20260709);
    const weeks = 53;
    const days = 7;
    const out = [];
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const r = rand();
        let level = 0;
        if (r > 0.55) level = 1;
        if (r > 0.72) level = 2;
        if (r > 0.86) level = 3;
        if (r > 0.95) level = 4;
        out.push({ w, d, level });
      }
    }
    return out;
  }, []);

  return (
    <div className="contrib">
      <div className="contrib-grid" role="img" aria-label="GitHub contribution graph">
        {cells.map((c, i) => (
          <motion.span
            key={i}
            className={`contrib-cell lvl-${c.level}`}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.28,
              delay: Math.min(0.6, (c.w * 7 + c.d) * 0.0016),
              ease: EASE,
            }}
          />
        ))}
      </div>
      <div className="contrib-legend">
        <span>Less</span>
        <span className="contrib-cell lvl-0" />
        <span className="contrib-cell lvl-1" />
        <span className="contrib-cell lvl-2" />
        <span className="contrib-cell lvl-3" />
        <span className="contrib-cell lvl-4" />
        <span>More</span>
      </div>
    </div>
  );
}

function Ring({ value, total, color, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const pct = Math.min(1, value / total);
  const R = 34;
  const C = 2 * Math.PI * R;
  return (
    <div className="lc-ring" ref={ref}>
      <svg width="92" height="92" viewBox="0 0 92 92">
        <circle cx="46" cy="46" r={R} className="lc-track" />
        <motion.circle
          cx="46"
          cy="46"
          r={R}
          className="lc-progress"
          stroke={color}
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={inView ? { strokeDashoffset: C * (1 - pct) } : undefined}
          transition={{ duration: 1.2, ease: EASE }}
        />
      </svg>
      <div className="lc-ring-center">
        <span className="lc-ring-value">{value}</span>
        <span className="lc-ring-label">{label}</span>
      </div>
    </div>
  );
}

function Activity() {
  const { leetcode: lc, github } = DATA;
  return (
    <section id="activity" className="section">
      <SectionHeader
        index="04"
        kicker="Proof of work"
        title="Consistency, in public."
      />
      <div className="activity-grid">
        {/* GitHub */}
        <Reveal className="activity-card">
          <div className="activity-card-head">
            <div>
              <span className="activity-badge">GitHub</span>
              <a
                className="activity-handle"
                href={`https://github.com/${github.handle}`}
                target="_blank"
                rel="noreferrer"
              >
                @{github.handle}
              </a>
            </div>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="gh-icon">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
              />
            </svg>
          </div>
          <div className="activity-stats">
            {github.stats.map((s) => (
              <div key={s.label} className="activity-stat">
                <div className="activity-stat-value">{s.value}</div>
                <div className="activity-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <ContributionGrid />
        </Reveal>

        {/* LeetCode */}
        <Reveal delay={0.08} className="activity-card">
          <div className="activity-card-head">
            <div>
              <span className="activity-badge lc">LeetCode</span>
              <a
                className="activity-handle"
                href={`https://leetcode.com/${lc.handle}`}
                target="_blank"
                rel="noreferrer"
              >
                @{lc.handle}
              </a>
            </div>
            <div className="lc-streak" title="Current streak">
              🔥 {lc.streak}d
            </div>
          </div>

          <div className="lc-body">
            <div className="lc-total">
              <div className="lc-total-value">
                {lc.solved}
                <span className="lc-total-sub">/ {lc.total}</span>
              </div>
              <div className="lc-total-label">Problems solved</div>
            </div>
            <div className="lc-rings">
              {lc.breakdown.map((b) => (
                <Ring
                  key={b.label}
                  value={b.value}
                  total={b.total}
                  color={b.color}
                  label={b.label}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ==========================================================================
   12. EXPERIENCE — vertical timeline
   ========================================================================== */

function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section">
      <SectionHeader index="05" kicker="Journey" title="Where I've made an impact." />
      <div className="timeline" ref={ref}>
        <div className="timeline-rail" aria-hidden>
          <motion.div className="timeline-rail-fill" style={{ scaleY: lineScale }} />
        </div>
        {DATA.experience.map((job, i) => (
          <Reveal key={job.company + i} className="timeline-item" y={40} delay={i * 0.05}>
            <span className="timeline-node" aria-hidden />
            <div className="timeline-card">
              <div className="timeline-top">
                <h3 className="timeline-role">
                  {job.role} <span className="timeline-at">·</span>{" "}
                  <span className="timeline-company">{job.company}</span>
                </h3>
                <span className="timeline-period">{job.period}</span>
              </div>
              <ul className="timeline-points">
                {job.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   13. CONTACT
   ========================================================================== */

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    // Wire this to your email service / API route.
    setSent(true);
  };

  return (
    <section id="contact" className="section contact">
      <SectionHeader index="06" kicker="Contact" title="Let's build something." />
      <div className="contact-grid">
        <Reveal className="contact-left">
          <p className="contact-lead">
            Have a role, a project, or an idea worth chasing? My inbox is always open.
          </p>
          <a href={`mailto:${DATA.email}`} className="contact-email" data-cursor="hover">
            {DATA.email}
          </a>
          <ul className="contact-socials">
            {DATA.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" data-cursor="hover">
                  <span>{s.label}</span>
                  <span className="contact-handle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="contact-right">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="thanks"
                className="contact-thanks"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="thanks-check">✓</div>
                <h3>Message received.</h3>
                <p>Thanks, {form.name || "friend"} — I'll get back to you shortly.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact-form"
                onSubmit={submit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ada Lovelace"
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about it…"
                  />
                </div>
                <Magnetic className="btn btn-primary btn-block" type="submit">
                  <span>Send message</span>
                </Magnetic>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

/* ==========================================================================
   14. NAV + PROGRESS BAR
   ========================================================================== */

const NAV_LINKS = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Work", "projects"],
  ["Activity", "activity"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "nav-scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
      >
        <a href="#home" className="nav-logo" onClick={go("home")} aria-label="Home">
          <svg viewBox="0 0 58 48" width="34" height="28" aria-hidden>
            {/* top curve of the S — accent */}
            <path
              d="M34 11 C30 6.5, 17 6.5, 14.5 13 C12 19.5, 18.5 22, 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* bottom curve of the S — neutral */}
            <path
              d="M24 24 C29.5 26, 36 28.5, 33.5 35 C31 41.5, 18 41.5, 14 37"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* V left leg — accent */}
            <path
              d="M39 9 L46.5 39"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* V right leg — neutral */}
            <path
              d="M46.5 39 L54 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} data-cursor="hover">
              {label}
            </a>
          ))}
        </nav>
        <a href={DATA.resumeUrl} className="nav-resume" data-cursor="hover">
          Résumé
        </a>
      </motion.header>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />
    </>
  );
}

/* ==========================================================================
   15. FOOTER
   ========================================================================== */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-name">{DATA.name}</span>
        <span className="footer-meta">Designed &amp; built with care · © 2026</span>
        <a
          href="#home"
          className="footer-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          data-cursor="hover"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

/* ==========================================================================
   16. ROOT PAGE
   ========================================================================== */

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  // Lock scroll while the preloader is up.
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  const handleDone = useCallback(() => {
    // Small delay so the wipe-out reads before content animates in.
    setTimeout(() => {
      setLoading(false);
      setReady(true);
    }, 200);
  }, []);

  return (
    <>


      <CustomCursor />

      <AnimatePresence>
        {loading && <Preloader key="preloader" onDone={handleDone} />}
      </AnimatePresence>

      {/* Cinematic overlays */}
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />

      <Nav />

      <main className="page">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Activity />
        <Experience />
        <Contact />
      </main>

      <Footer />

      {/* ===================== STYLES ===================== */}

    </>
  );
}