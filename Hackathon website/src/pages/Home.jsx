import React from 'react'
import { Hero } from '../Components/Hero'
import { About } from '../Components/About'
import { Details } from '../Components/Details'
import { CallToAction } from '../Components/callToAction'
// import './Home.css' // Make sure your styles are imported
import '../style.css'

const Home = () => (
  <div className="container">
    <Hero />
    <About />
    <Details />
    <CallToAction />
  </div>
)

export default Home
