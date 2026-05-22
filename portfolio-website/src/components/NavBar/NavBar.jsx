import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import { ShineBorder } from '../ui/shine-border';
import { motion } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    const links = ['SKILLS', 'PROJECTS'];

    return (
        <motion.div
            className='flex justify-center mb-18'
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200, delay: 0.1 }}
        >
            <div className="backdrop-blur-md bg-gray-300/10 shadow-md fixed rounded-4xl mt-5 w-[70%] z-50 px-8">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    {/* Logo */}
                    <a href="#top">
                        <div className="text-2xl font-bold text-white font-inter">Satvik Vansh<span className="text-yellow-400">.</span></div>
                    </a>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex space-x-15">
                        <li>
                            <a href="#top" className="text-gray-200 font-space hover:text-green-400 transition-all">HOME</a>
                        </li>
                        {links.map(link => (
                            <li>
                                <a href={`#${link.toLowerCase()}`} className="text-gray-200 font-space hover:text-green-400 transition-all">{link}</a>
                            </li>
                        ))}
                        <li>
                            <a href="#contact" className="text-gray-200 font-space hover:text-green-400 transition-all">CONTACT</a>
                        </li>
                    </ul>

                    {/* Mobile Menu Icon */}
                    <button onClick={toggleMenu} className="md:hidden text-gray-700 focus:outline-none">
                        {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white px-6 py-4 space-y-4 shadow-inner">
                        {links.map(link => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="block text-gray-700 hover:text-indigo-600"
                                onClick={() => setIsOpen(false)}
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                )}
                <ShineBorder shineColor={["#1B4D3E", "#4CBB17", "#FFFFFF"]} />
            </div>
        </motion.div>
    );
}