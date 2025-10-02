import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './pages/Home'
import { Footer } from './Components/Footer'
import Register from './pages/Register'
import Rules from './pages/Rules'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/rules" element={<Rules />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App