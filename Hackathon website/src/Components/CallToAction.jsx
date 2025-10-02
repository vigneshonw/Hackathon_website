import React from 'react'
import '../style.css' // Make sure your styles are imported

export const CallToAction = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Code Your Way to Victory?</h2>
          <p>
            Join hundreds of developers, designers, and innovators in the ultimate gaming hackathon experience.
          </p>
          <div className="cta-buttons">
            <a href="/register" className="btn btn-primary">
              <i className="fas fa-user-plus"></i> Register Now
            </a>
            <a href="/rules" className="btn btn-outline">
              <i className="fas fa-book"></i> View Rules
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// export default CallToAction
