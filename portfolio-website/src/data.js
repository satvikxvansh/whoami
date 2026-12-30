// All of the site's content lives here. Edit this file to change what the page says.
// Anything marked DUMMY is made up or unconfirmed and should be replaced or checked.

export const PROFILE = {
  name: 'Satvik Vansh',
  firstName: 'satvik',
  city: 'Varanasi',
  timeZone: 'Asia/Kolkata',
  email: 'satvikvansh@gmail.com',
  resume:
    'https://drive.google.com/file/d/1ST3wyecqCfKd9tjuDn8LURtYk-tJqEI0/view?usp=drive_link',
  avatar: '/me.jpg', // An image path, or the name of a pixel icon.
}

export const SOCIALS = [
  { icon: 'github', label: 'github', handle: '@satvikxvansh', href: 'https://github.com/satvikxvansh' },
  { icon: 'linkedin', label: 'linkedin', handle: '/in/satvik-vansh', href: 'https://www.linkedin.com/in/satvik-vansh' },
  { icon: 'x', label: 'x', handle: '@satvikvansh', href: 'https://x.com/satvikvansh' },
]

// `says` is what the mascot remarks when you reach that section.
export const NAV = [
  { id: 'home', label: 'home', says: "hi, i'm node. i have exactly one edge." },
  { id: 'work', label: 'work', says: 'go on, drag these around.' },
  { id: 'numbers', label: 'numbers', says: 'yes, satvik counted.' },
  { id: 'activity', label: 'activity', says: 'the empty squares are called sleep.' },
  { id: 'journey', label: 'journey', says: 'electronics degree. software problem.' },
  { id: 'stack', label: 'stack', says: 'node.js is not named after me. i asked.' },
  { id: 'shelf', label: 'shelf', says: 'satvik has read at least the spines.' },
  { id: 'contact', label: 'contact', says: 'say hi. satvik reads everything.' },
]

// Words with an `icon` get an animated pixel icon in front of them.
export const HEADLINE = [
  [{ text: 'i' }, { text: 'built' }, { text: 'github-gpt', icon: 'chat' }],
  [{ text: 'and' }, { text: 'a' }, { text: 'live' }, { text: 'typing racer.', icon: 'flag' }],
]

export const BIO = {
  before: 'final-year undergrad at bit mesra, open to sde internships and full-time roles. i build full-stack, and i like the backend most: search, real-time systems and what happens under load. ',
  links: [
    { text: 'github-gpt', href: 'https://usegithubgpt.vercel.app/', after: ' answers questions about any public repo and cites the exact lines. ' },
    { text: 'typing racer', href: 'https://gettypingracer.vercel.app', after: ' held 200 simulated players at once without dropping a race.' },
  ],
}

export const PROJECTS = [
  {
    id: 'github-gpt',
    name: 'github-gpt',
    title: 'GitHub-GPT',
    tagline: 'ask a repo anything.\nit shows its sources.',
    line: 'answers questions about any public github repo, and points to the exact lines it used.',
    details: [
      'splits a repo at function and class boundaries, embeds it into postgres with pgvector, then runs keyword and vector search together and merges the two rankings.',
      'on a 47-question benchmark, the right file made the top 8 for 95.7% of questions, up from 80.9% with vector search alone.',
      'answers cite the chunks they used, with line numbers pinned to the commit that was indexed, so the links never drift.',
      'it all runs on free tiers, so the server can need about a minute to wake up.',
    ],
    tags: ['python', 'fastapi', 'postgresql', 'pgvector', 'langchain', 'react', 'typescript', 'docker'],
    live: 'https://usegithubgpt.vercel.app/',
    code: 'https://github.com/satvikxvansh/github-GPT-using-RAG',
    image: '/github-gpt.webp',
    colour: '#5b4cf0',
    ink: '#f4f2ff',
    art: 'cite',
  },
  {
    id: 'typing-racer',
    name: 'typing racer',
    title: 'Typing Racer',
    tagline: 'four people.\none paragraph. go.',
    line: 'live typing races for up to four people, refereed entirely by the server.',
    details: [
      'keystrokes stream over socket.io and the server works out speed, accuracy and placement, so the browser never reports its own score.',
      'in load tests the deployed server held 200 simulated players across 50 rooms at a median latency of 141 ms, with no failed races.',
      'after a race you get your pace charted second by second, and a short coaching note from gemini.',
      'join as a guest, or practise alone against the clock.',
    ],
    tags: ['next.js', 'typescript', 'socket.io', 'node.js', 'express', 'tailwind', 'gemini'],
    live: 'https://gettypingracer.vercel.app',
    code: 'https://github.com/satvikxvansh/multiplayer-typing-racer',
    image: '/typing-racer.webp',
    colour: '#cf1030',
    ink: '#fff3e2',
    art: 'lanes',
  },
  {
    id: 'codefolio',
    name: 'codefolio',
    title: 'Codefolio',
    tagline: 'every coding profile,\nin one place.',
    line: 'pulls your stats from every coding platform into a single dashboard you can share.',
    details: [
      'a centralized dashboard in react and express that aggregates real-time statistics from coding platforms over rest apis, cutting profile tracking time by 40%.',
      'sessions are secured with json web tokens and protected routes, so each dashboard stays private to its owner.',
      'a responsive front end renders everything dynamically, with quick access to curated coding resources.',
    ],
    tags: ['react', 'express', 'node.js', 'mongodb', 'rest apis', 'jwt', 'git'],
    live: 'https://getcodefolio.vercel.app/',
    code: 'https://github.com/satvikxvansh/codefolio',
    image: '/pr3.png',
    colour: '#0b5a41',
    ink: '#f3f0e6',
    art: 'bars',
  },
  {
    id: 'canteeniq',
    name: 'canteeniq',
    title: 'CanteenIQ',
    tagline: 'a hostel mess that\nknows who is coming.',
    line: 'predicts mess attendance so the kitchen cooks what people will actually eat.',
    details: [
      'a full-stack mess management system using react, node.js, flask and mongodb, with machine learning models for attendance prediction, food waste analysis and cost control.',
      'hostel food waste fell from 18% to 10%, a 44.4% reduction, through predictive analytics.',
      'better-planned meal preparation enables savings of more than rs. 4 lakh a year.',
    ],
    tags: ['react', 'express', 'flask', 'mongodb', 'jwt', 'scikit-learn', 'pandas'],
    live: 'https://getcanteeniq.vercel.app/',
    code: 'https://github.com/satvikxvansh/smart-mess-management',
    image: '/pr4.png',
    colour: '#ffb52e',
    ink: '#1f1503',
    art: 'plates',
  },
  {
    id: 'graph-visualizer',
    name: 'graph visualizer',
    title: 'Graph Visualizer',
    tagline: 'type a matrix,\nget a graph.',
    line: 'turns an adjacency matrix or list into a graph you can drag around.',
    details: [
      'draws adjacency matrices and lists in the browser, cutting manual plotting time by 85%.',
      'react-force-graph renders 1,000+ nodes and edges in real time.',
      'the layout is responsive and works across devices.',
    ],
    tags: ['react', 'tailwind', 'react-force-graph'],
    live: 'https://visualizegraphs.vercel.app',
    code: 'https://github.com/satvikxvansh/graph-visualizer',
    image: '/pr2.png',
    colour: '#2f5bff',
    ink: '#f2f5ff',
    art: 'graph',
  },
  {
    id: 'password-generator',
    name: 'password generator',
    title: 'Password Generator',
    tagline: 'q}R@oZlr#GV,\nbut yours.',
    line: 'makes passwords as long and as strange as you want them.',
    details: [
      'a customizable generator in react with selectable character sets: letters, numbers and symbols.',
      'gives people control over what goes in, improving password strength by 80% over static generators.',
    ],
    tags: ['react', 'tailwind'],
    live: '',
    code: 'https://github.com/satvikxvansh/password-generator',
    image: '/pr1.png',
    colour: '#ff9fc4',
    ink: '#2b0716',
    art: 'keys',
  },
]

export const PASSES = [
  { icon: 'trophy', big: '1840', title: 'leetcode rating', detail: 'earned one contest at a time', foot: '@satvikxvansh', colour: '#cf1030', ink: '#fff3e2' },
  { icon: 'sword', big: '1207', title: 'codeforces rating', detail: 'still climbing', foot: 'pupil', colour: '#ffb52e', ink: '#1f1503' },
  { icon: 'bulb', big: '900+', title: 'problems solved', detail: 'dsa and competitive programming, across platforms', foot: 'since 2023', colour: '#2f5bff', ink: '#f2f5ff' },
  { icon: 'flame', big: '50+', title: 'contests entered', detail: 'against the clock', foot: 'and counting', colour: '#9be7d8', ink: '#06251f' },
]

export const GITHUB = { handle: 'satvikxvansh' }

export const LEETCODE = {
  handle: 'satvikxvansh',
  solved: 742, // DUMMY: confirm
  streak: 128, // DUMMY: confirm, in days
  breakdown: [
    { label: 'easy', value: 220, total: 850, colour: '#1c9a5b' }, // DUMMY: confirm
    { label: 'medium', value: 410, total: 1750, colour: '#e08a12' }, // DUMMY: confirm
    { label: 'hard', value: 112, total: 600, colour: '#cf1030' }, // DUMMY: confirm
  ],
}

export const JOURNEY = [
  {
    icon: 'cap',
    period: '2023 to now',
    title: 'b.tech in electronics & communication',
    place: 'birla institute of technology, mesra',
    points: [
      'final-year undergraduate, batch of 2027.',
      'building strong foundations in data structures and algorithms, operating systems, dbms, computer networks and oop.',
    ],
    says: 'satvik came for the circuits.',
    colour: '#4636c9',
    ink: '#f4f2ff',
  },
  {
    icon: 'sword',
    period: '2023 to now',
    title: 'learning to solve things quickly',
    place: 'leetcode, codeforces and friends',
    points: [
      'solved 900+ dsa and competitive programming problems.',
      'took part in 50+ contests to sharpen problem-solving under pressure.',
      'rated 1840 on leetcode and 1207 on codeforces.',
    ],
    says: 'satvik dreams in o(log n).',
    colour: '#ffb52e',
    ink: '#1f1503',
  },
  {
    icon: 'hammer',
    period: '2024 to now',
    title: 'building real software',
    place: 'side projects, start to finish',
    points: [
      'started with mern apps, then moved on to search (github-gpt) and real-time multiplayer (typing racer).',
      'exploring low-level design, backend architecture and scalable systems while preparing for engineering roles.',
    ],
    says: "that's how i got here.",
    colour: '#0b6b4e',
    ink: '#effaf4',
  },
]

export const TOOLS = [
  { name: 'c++', href: 'https://isocpp.org' },
  { name: 'java', href: 'https://dev.java' },
  { name: 'javascript', href: 'https://developer.mozilla.org/docs/Web/JavaScript' },
  { name: 'typescript', href: 'https://www.typescriptlang.org' },
  { name: 'python', href: 'https://www.python.org' },
  { name: 'sql', href: 'https://en.wikipedia.org/wiki/SQL' },
  { name: 'react', href: 'https://react.dev' },
  { name: 'next.js', href: 'https://nextjs.org' },
  { name: 'redux', href: 'https://redux.js.org' },
  { name: 'tailwind', href: 'https://tailwindcss.com' },
  { name: 'framer motion', href: 'https://motion.dev' },
  { name: 'node.js', href: 'https://nodejs.org' },
  { name: 'express', href: 'https://expressjs.com' },
  { name: 'fastapi', href: 'https://fastapi.tiangolo.com' },
  { name: 'socket.io', href: 'https://socket.io' },
  { name: 'postgresql', href: 'https://www.postgresql.org' },
  { name: 'mongodb', href: 'https://www.mongodb.com' },
  { name: 'graphql', href: 'https://graphql.org' },
  { name: 'redis', href: 'https://redis.io' },
  { name: 'rest apis', href: 'https://developer.mozilla.org/docs/Glossary/REST' },
  { name: 'jwt', label: 'jwt / oauth', href: 'https://jwt.io' },
  { name: 'docker', href: 'https://www.docker.com' },
  { name: 'git', href: 'https://git-scm.com' },
  { name: 'github', href: 'https://github.com' },
  { name: 'postman', href: 'https://www.postman.com' },
  { name: 'figma', href: 'https://www.figma.com' },
  { name: 'vscode', label: 'vs code', href: 'https://code.visualstudio.com' },
  { name: 'vercel', href: 'https://vercel.com' },
]

export const FUNDAMENTALS =
  'and underneath it all: data structures & algorithms, operating systems, dbms, oop, system design and computer networks.'

// DUMMY: swap in a song you actually have on repeat.
export const SONG = {
  line: 'on loop until the tests pass',
  title: 'your song here',
  artist: 'your artist here',
  href: 'https://open.spotify.com',
}

// `w` and `h` are the spine size in pixels. The last book is the one that rests open.
export const BOOKS = [
  { title: 'the alchemist', author: 'paulo coelho', colour: '#e39a1f', ink: '#2a1503', w: 42, h: 222 },
  { title: '1984', author: 'george orwell', colour: '#12100e', ink: '#ff6b5e', w: 46, h: 236 },
  { title: 'white nights', author: 'fyodor dostoevsky', colour: '#dfe6f2', ink: '#1d2c52', w: 32, h: 208 },
  { title: 'the metamorphosis', author: 'franz kafka', colour: '#1f7a55', ink: '#eefaf2', w: 36, h: 216 },
  { title: 'the subtle art of not giving a f*ck', author: 'mark manson', colour: '#f2682a', ink: '#fff6ec', w: 48, h: 244 },
  { title: 'to kill a mockingbird', author: 'harper lee', colour: '#7a2348', ink: '#ffe9f1', w: 50, h: 238 },
]

export const TERMINAL = [
  {
    cmd: 'whoami',
    out: [['satvik vansh, aspiring software engineer', 'strong'], ['dsa, full-stack, systems at scale', 'dim']],
  },
  {
    cmd: 'cat skills.json',
    out: [
      ['{', 'dim'],
      ['  "frontend": ["react", "next.js"],', 'blue'],
      ['  "backend": ["node.js", "fastapi"],', 'green'],
      ['  "cp": ["leetcode", "codeforces"]', 'amber'],
      ['}', 'dim'],
    ],
  },
  {
    cmd: 'ls projects',
    out: [['github-gpt  typing-racer', 'strong'], ['codefolio  canteeniq', 'dim'], ['graph-visualizer  password-generator', 'dim']],
  },
  {
    cmd: 'echo $STATUS',
    out: [['open to opportunities', 'green']],
  },
]

export const CONTACT = {
  title: 'open to sde internships and full-time roles.',
  lead: 'have a role, a project or an idea worth chasing? my inbox is always open.',
  emailjs: { service: 'service_claubwb', template: 'template_s4hpigh', publicKey: 'npOX6pG8evuEOi1eN' },
}
