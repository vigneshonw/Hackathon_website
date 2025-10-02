import React from 'react'
import '../../style.css' // Make sure your styles are imported

export const Rdetails = () => {
  const quickLinks = [
    {
      href: 'rules.html',
      icon: 'fas fa-gavel',
      label: 'Rules & Regulations',
    },
    {
      href: 'index.html#about',
      icon: 'fas fa-info-circle',
      label: 'Event Details',
    },
    {
      href: 'mailto:codecrush2025@college.edu',
      icon: 'fas fa-envelope',
      label: 'Contact Support',
    },
    {
      href: 'index.html',
      icon: 'fas fa-home',
      label: 'Back to Home',
    },
  ]

  const faqs = [
    {
      question: 'Can I register individually?',
      answer: "Yes! We'll help match you with other participants to form a team.",
    },
    {
      question: 'Is there a registration fee?',
      answer: 'No, registration is completely free! Just bring your laptop and enthusiasm.',
    },
    {
      question: 'Can I change team details later?',
      answer: 'Minor changes are allowed until 24 hours before the event. Contact us for assistance.',
    },
    {
      question: "What if I'm a beginner?",
      answer: 'Perfect! We welcome all skill levels. Mentors will be available to help throughout the event.',
    },
  ]

  return (
    <section className="rdetails-section">
      <div className="container">
        <div className="quick-links">
          <h3><i className="fas fa-link"></i> Quick Links</h3>
          <div className="links-grid">
            {quickLinks.map((link, index) => (
              <a href={link.href} className="quick-link" key={index}>
                <i className={link.icon}></i>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="faq-section">
          <h3><i className="fas fa-question-circle"></i> Registration FAQ</h3>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// export default Rdetails