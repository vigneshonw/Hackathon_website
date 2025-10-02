import React from 'react'
import '../style.css'

export const About = () => {
  const aboutItems = [
    {
      icon: 'fas fa-calendar-alt',
      title: '48-Hour Challenge',
      description: 'Two intense days of coding, creating, and innovating with cutting-edge technologies.',
    },
    {
      icon: 'fas fa-trophy',
      title: '₹50,000 Prize Pool',
      description: 'Compete for amazing cash prizes, internship opportunities, and exclusive swag.',
    },
    {
      icon: 'fas fa-users',
      title: 'Team Building',
      description: 'Form teams of 2-4 members and collaborate to build the next big innovation.',
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'All Skill Levels',
      description: 'From beginners to experts, everyone is welcome to participate and learn.',
    },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About CodeCrush 2025</h2>
        <div className="about-grid">
          {aboutItems.map((item, index) => (
            <div className="about-card" key={index}>
              <div className="card-icon">
                <i className={item.icon}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// export default About
