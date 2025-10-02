import React from 'react'
import '../style.css' // Make sure your styles are imported

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3><i className="fas fa-gamepad"></i> CodeCrush 2025</h3>
            <p>The ultimate gaming hackathon experience for students and developers.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="/rules">Rules</a></li>
              <li><a href="/register">Register</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p><i className="fas fa-envelope"></i> codecrush2025@college.edu</p>
            <p><i className="fas fa-phone"></i> +91 98765 43210</p>
            <p><i className="fas fa-map-marker-alt"></i> Your College Campus</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 CodeCrush Hackathon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// export default Footer
