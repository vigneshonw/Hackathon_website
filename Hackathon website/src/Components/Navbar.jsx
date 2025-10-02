import React from 'react'
import { Link } from 'react-router-dom'
import '../style.css' // Make sure your styles are imported

const Navbar = () => (
  <nav>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
              <Link
              to={"/"}
              >
                <h2><i class="fas fa-gamepad"></i> CodeCrush 2025</h2>
              </Link>
            </div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="/" class="nav-link">Home</a>
                </li>
                <li class="nav-item">
                    <a href="#about" class="nav-link">About</a>
                </li>
                <li class="nav-item">
                    <a href="/rules" class="nav-link">Rules</a>
                </li>
                <li class="nav-item">
                    <a href="/register" class="nav-link register-btn">Register</a>
                </li>
            </ul>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>
    <Link to="/">Home</Link> |{' '}
    <Link to="/register">Register</Link> |{' '}
    <Link to="/rules">Rules</Link>
  </nav>
)

export default Navbar