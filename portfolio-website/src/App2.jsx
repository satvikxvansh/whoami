import { useState } from 'react'
import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'
import './App.css'
import { motion } from "framer-motion";


function App() {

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
      <motion.div variants={buttonVariants}>
        <NavBar />
      </motion.div>
      <Home />
      <div className='relative z-50'>
        <Footer />
      </div>
    </>
  )
}

export default App
