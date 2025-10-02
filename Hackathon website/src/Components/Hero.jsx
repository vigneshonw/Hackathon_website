import React from 'react'
// import './Hero.css' // Make sure your styles are imported
import '../style.css'    

export const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="glow-text">CodeCrush</span>
            <span className="year">2025</span>
          </h1>
          <p className="hero-subtitle">Ultimate Gaming Hackathon Experience</p>

          <div className="countdown-timer">
            {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
              <div className="timer-box" key={unit}>
                <span id={unit}>00</span>
                <label>{unit.charAt(0).toUpperCase() + unit.slice(1)}</label>
              </div>
            ))}
          </div>

          <div className="hero-buttons">
            <a href="/register" className="btn btn-primary">
              <i className="fas fa-rocket"></i> Register Now
            </a>
            <a href="#about" className="btn btn-secondary">
              <i className="fas fa-info-circle"></i> Learn More
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-cube">
            <div className="cube">
              <div className="face front"><i className="fas fa-code"></i></div>
              <div className="face back"><i className="fas fa-trophy"></i></div>
              <div className="face right"><i className="fas fa-users"></i></div>
              <div className="face left"><i className="fas fa-rocket"></i></div>
              <div className="face top"><i className="fas fa-star"></i></div>
              <div className="face bottom"><i className="fas fa-gamepad"></i></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// export default Hero
