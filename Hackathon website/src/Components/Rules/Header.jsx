import React from 'react'
import '../../style.css' // Make sure your styles are imported

export const Header = () => {
  return (
    <section className="rules-header">
      <div className="container">
        <h1 className="page-title">
          <i className="fas fa-gavel"></i>
          <span className="glow-text">Rules & Regulations</span>
        </h1>
        <p className="page-subtitle">Please read carefully before participating</p>
      </div>
    </section>
  )
}

// export default RulesHeader
