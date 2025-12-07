import { useState } from 'react'
import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'
import './App.css'
import { Outlet } from 'react-router-dom';

function App() {

  return (
    <>
        <NavBar />
        <Home />
        <div className='relative z-50'>
          <Footer />
        </div>
    </>
  )
}

export default App
