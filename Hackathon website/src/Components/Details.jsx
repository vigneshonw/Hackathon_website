import React from 'react'
import '../style.css' // Make sure your styles are imported

export const Details = () => {
  const details = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Venue',
      description: 'Your College Campus\nMain Auditorium & Labs',
    },
    {
      icon: 'fas fa-clock',
      title: 'Duration',
      description: '48 Hours\nNov 15-17, 2025',
    },
    {
      icon: 'fas fa-users',
      title: 'Team Size',
      description: '2-4 Members\nPer Team',
    },
    {
      icon: 'fas fa-gift',
      title: 'Registration',
      description: 'Free Entry\nLimited Seats',
    },
  ]

  return (
    <section className="event-details">
      <div className="container">
        <h2 className="section-title">Event Details</h2>
        <div className="details-grid">
          {details.map((item, index) => (
            <div className="detail-item" key={index}>
              <i className={item.icon}></i>
              <h3>{item.title}</h3>
              {item.description.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// export default Details
