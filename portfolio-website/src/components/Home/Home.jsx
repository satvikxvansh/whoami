import SpotlightCard from '../SpotlightCard';
import { CursorTooltip } from "../Tooltip";
import { CiGlobe } from 'react-icons/ci'
import { FaGithub } from 'react-icons/fa'
import { useRef } from 'react';
import TextCursor from '../TextCursor';
import emailjs from '@emailjs/browser';
import BorderGlow from '../BorderGlow';
import RotatingText from '../RotatingText'
import { motion } from "framer-motion";

import ShinyText from '../ShinyText';
import GradientText from '../GradientText';


// import { BorderBeam } from "../ui/border-beam"
import { ShineBorder } from '../ui/shine-border';


function Home() {
  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };
  const lang = [
    { id: 1, content: "C++", src: "/c++.webp" },
    { id: 1, content: "C", src: "/c.webp" },
    { id: 2, content: "Python", src: "/py.webp" },
    { id: 3, content: "JavaScript", src: "/js.webp" },
    { id: 4, content: "Java", src: "/java.webp" },
    { id: 5, content: "Typescript", src: "/typ.webp" },
  ];
  const Frontend = [
    { id: 1, content: "HTML", src: "/html.webp" },
    { id: 1, content: "CSS", src: "/css3.png" },
    { id: 2, content: "Tailwind", src: "/tailwind.webp" },
    { id: 3, content: "React", src: "/react.webp" },
    { id: 4, content: "NextJS", src: "/next.webp" },
  ];
  const Backend = [
    { id: 1, content: "node.js", src: "/node.webp" },
    { id: 1, content: "ExpressJS", src: "/express.png" },
    { id: 2, content: "MongoDB", src: "/mongo.webp" },
  ];
  const tools = [
    { id: 1, content: "Git", src: "/git.webp" },
    { id: 1, content: "GitHub", src: "/github.webp" },
  ];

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
      live: "",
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

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_claubwb', 'template_s4hpigh', form.current, {
      publicKey: 'npOX6pG8evuEOi1eN',
    })
      .then(
        () => {
          console.log('SUCCESS!');
          console.log(form);
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", damping: 25, stiffness: 200 },
    },
  };

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 25, stiffness: 200 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", damping: 20, stiffness: 300 },
    },
  };

  return (
    <>
      {/* Home Section */}
      <div id="home" className="mt-4 flex justify-evenly">
        <div className="z-1 flex justify-center items-center content-center h-[90vh] flex-3">

          <motion.div
            className="flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Rotating text */}
            <motion.div variants={fadeUpVariants}>
              <RotatingText
                texts={['Hi!', 'Hi There!', 'Hello!', 'Namaste!']}
                mainClassName="px-2 sm:px-2 md:px-3 bg-green-400 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 rounded-lg text-8xl font-bold"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
                splitBy="characters"
                auto
                loop
              />
              <br />
            </motion.div>

            {/* Name heading */}
            <motion.div variants={fadeUpVariants}>
              <h1 className="lg:text-6xl md:text-5xl xl:text-8xl font-bold py-3 bg-linear-[160deg] from-gray-50 to-gray-400 inline-block text-transparent bg-clip-text font-inter">
                This is Satvik Vansh
                <span className="text-yellow-300 text-8xl">.</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.div className="flex items-center" variants={fadeInVariants}>
              <p className="text-white bg-clip-text text-xl text-l font-thin font-inter">
                Full Stack Developer with expertise in{" "}
                <span className="font-light italic">React.js, Node.js, and responsive UI design</span>.{" "}
                <br />
                Specializing in scalable web solutions and available for hire for challenging development roles.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div className="pt-10 flex justify-center" variants={buttonVariants}>
              <a id="resume"
                className="relative overflow-hidden p-3 px-5 mr-5 rounded-sm bg-blue-600 text-white font-space hover:bg-blue-500 transition-all duration-200 hover:shadow-lg shadow-blue-500/50 shadow-custom-top"
                href="https://drive.google.com/file/d/1LeLq59Uku58oaQ9z7X1FJZSOr1KH2xgr/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find my Resume
              </a>
              <a href="#contact"
                className="relative flex items-center text-white p-3 px-5 ml-3 cursor-pointer rounded-sm border-white/20 border-1 font-space transition-all duration-200 hover:bg-green-400/10 hover:border-white/40"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Skills Section */}
      <div id="skills">
        <div className="flex flex-col ">
          <motion.div className='z-1 mt-20 mb-10 flex flex-col justify-center'
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.7 }}>
            <div className='flex justify-center'>
              <div className=' bg-green-400/50 w-3 rounded-sm drop-shadow-lg drop-shadow-green-300/70'></div>
              <h1 className='px-10 bg-linear-to-r from-green-400/20 to-pink-300/0 text-7xl font-inter font-bold text-white'>Skills<span className="text-yellow-300">.</span></h1>
            </div>
            <div className='flex justify-center m-5'>
              <p className="bg-linear-[160deg] from-gray-50 to-gray-400 inline-block text-transparent bg-clip-text text-xl text-l font-light">Get acquainted with my <span className='font-medium'>programming skills</span><span className="text-yellow-300">.</span></p>
            </div>
          </motion.div>

          {/* skill list */}
          <div className='z-1 mx-80'>
            <div className='font-medium italic font-inter mb-5 text-2xl text-white'>Programming Languages</div>
            <div className='ml-2 flex flex-row'>
              {lang.map((tech) => (
                <CursorTooltip key={tech.id} content={tech.content}>
                <motion.div
                  variants={fadeUpVariants} initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  className='mr-12 w-22 h-22'>
                    <img className='object-fill' src={tech.src} alt={tech.content} />
                </motion.div>
                </CursorTooltip>
              ))}
            </div>

            <div className=' my-10 font-medium italic font-inter mb-5 text-2xl text-white'>Frontend</div>
            <div className='ml-2 flex flex-row'>
              {Frontend.map((tech) => (
                <CursorTooltip key={tech.id} content={tech.content}>
                <motion.div
                  variants={fadeUpVariants} initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ delay: 0.5 }}
                  className='mr-12 w-22 h-22'>
                    <img className='object-fill' src={tech.src} alt={tech.content} />
                </motion.div>
                </CursorTooltip>
              ))}
            </div>

            <div className=' my-10 font-medium italic font-inter mb-5 text-2xl text-white'>Backend</div>
            <div className='ml-2 flex flex-row'>
              {Backend.map((tech) => (
                <CursorTooltip key={tech.id} content={tech.content}>
                <motion.div
                  variants={fadeUpVariants} initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ delay: 1 }}
                  className='mr-12 w-22 h-22'>
                    <img className='object-fill' src={tech.src} alt={tech.content} />
                </motion.div>
                </CursorTooltip>
              ))}
            </div>

            <div className=' my-10 font-medium italic font-inter mb-5 text-2xl text-white'>Tools</div>
            <div className='ml-2 flex flex-row'>
              {tools.map((tech) => (
                <CursorTooltip key={tech.id} content={tech.content}>
                <motion.div
                  variants={fadeUpVariants} initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ delay: 1.5 }}
                  className='mr-12 w-22 h-22'>
                    <img className='object-fill' src={tech.src} alt={tech.content} />
                </motion.div>
                </CursorTooltip>
              ))}
              <CursorTooltip content="VS Code">
                <div className='mr-12 w-22 h-22'><img className='h-full w-full object-cover rounded-xl' src={"/vs.jpg"} alt="" /></div>
              </CursorTooltip>
            </div>
            <div className='ml-2'>
            </div>
          </div>
        </div>
      </div>

    {/* Projects Section */}
      <div id="projects">
        <div className="h-auto flex-3">
          {/* header */}
          <motion.div className='mt-20 mb-10 flex flex-col justify-center items-center'
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.7 }}>
            <div className='z-1 flex justify-center'>
              <div className='bg-green-400/50 w-3 rounded-sm drop-shadow-lg drop-shadow-green-300/70'></div>
              <h1 className='px-10 bg-linear-to-r from-green-400/20 to-pink-300/0 text-7xl font-inter font-bold text-white'>Projects<span className="text-yellow-300">.</span></h1>
            </div>
            <div className='z-1 flex justify-center m-5'>
              <p className="bg-linear-[160deg] from-gray-50 to-gray-400 inline-block text-transparent bg-clip-text text-xl text-l font-light">My projects and previous works based on <span className='font-medium'>Web Development</span><span className="text-yellow-300">.</span></p>
            </div>
          </motion.div>

          {/* List */}
          <div className='flex flex-col items-center justify-around gap-10 mx-30 font-inter'>

            {projects.map(({ title, description, tags, github, live, image }) => (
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
                <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(175, 255, 175, 0.1)">
                  <div className="flex-3 flex flex-col gap-5 p-12">
                    <div>
                      <p className="bg-linear-[160deg] text-green-300 inline-block bg-clip-text text-2xl font-bold font-space">
                        {title}
                      </p>
                    </div>
                    <div>
                      <p className="bg-linear-[160deg] text-white text-lg font-thin">
                        {description}
                      </p>
                    </div>
                    <div>
                      {tags.map((tag) => (
                        <span key={tag} className="mr-5 px-3 py-2 text-sm text-white bg-green-400/30 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="inline-flex mt-6">
                      <a href={github} target="_blank" rel="noopener noreferrer">
                        <button className="mr-5 inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-300 text-black font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-500/50 cursor-pointer">
                          <FaGithub className="text-2xl" />
                          <span>GitHub</span>
                        </button>
                      </a>
                      {live && (
                        <a href={live} target="_blank" rel="noopener noreferrer">
                          <button className="mr-5 inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-300 text-black font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-500/50 cursor-pointer">
                            <CiGlobe />
                            <span>Live</span>
                          </button>
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex-2 ml-0 m-5">
                    <img src={image} className="h-full object-cover rounded-3xl shadow-xl/20" alt={title} />
                  </div>
                </SpotlightCard>
              </BorderGlow>
            ))}

          </div>

        </div>

      </div>

      {/* Contact Me Section */}
      <div id="contact" className='relative z-1 font-inter'>
        <motion.div className='mt-20 mb-10 flex flex-col justify-center items-center'
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.7 }}>
          <div className='flex justify-center'>
            <div className=' bg-green-400/50 w-3 rounded-sm drop-shadow-lg drop-shadow-green-300/70'></div>
            <h1 className='px-10 bg-linear-to-r from-green-400/20 to-pink-300/0 text-7xl font-inter font-bold text-white'>Contact Me<span className="text-yellow-300">.</span></h1>
          </div>
          <div className='flex justify-center m-5 mb-0'>
            <p className="bg-linear-[160deg] from-gray-50 to-gray-400 inline-block text-transparent bg-clip-text text-xl text-l font-light">Get in <span className='font-medium'>Touch</span><span className="text-yellow-300">.</span></p>
          </div>
        </motion.div>

        <div className="min-h-screen flex flex-row justify-evenly items-center px-4">
          <div className="flex ml-[10%] relative w-full max-w-md rounded-2xl bg-gray-900/80 border border-gray-700/60 shadow-2xl sm:p-8 backdrop-blur">
            {/* Glow */}
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-green-500/30 via-emerald-500/30 to-teal-500/30 opacity-60 blur-xl" />

            <div className="relative">
              <h2 className="text-2xl font-semibold text-white mb-2">
                Contact Me
              </h2>
              <p className="text-sm text-gray-400 mb-6">
                Have a question or want to work together? Drop a message below.
              </p>

              <form onSubmit={sendEmail} ref={form} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Write your message..."
                    className="w-full px-4 py-2.5 rounded-lg bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center w-full gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/40 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className='w-screen h-screen flex items-center justify-center'>
            <TextCursor
              text="⚛️"
              spacing={80}
              followMouseDirection={true}
              randomFloat={true}
              exitDuration={0.3}
              removalInterval={20}
              maxPoints={10}
            />
          </div>

        </div>
      </div>

    </>
  )
}

export default Home
