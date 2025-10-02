import React from 'react'
import '../../style.css' // Make sure your styles are imported

export const Rhead = () => {
  const stats = [
    { number: '250+', label: 'Registered' },
    { number: '50', label: 'Spots Left' },
    { number: '48hrs', label: 'To Go' },
  ]

  return (
    <section className="register-header">
      <div className="container">
        <h1 className="page-title">
          <i className="fas fa-user-plus"></i>
          <span className="glow-text">Register Now</span>
        </h1>
        <p className="page-subtitle">Join the ultimate gaming hackathon experience!</p>

        <div className="registration-stats">
          {stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// export default RegisterHeader
