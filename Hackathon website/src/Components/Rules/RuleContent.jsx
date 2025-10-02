import React from 'react'
import '../../style.css' // Make sure your styles are imported

const ruleSections = [
  {
    icon: 'fas fa-info-circle',
    title: 'General Rules',
    items: [
      'Participants must be currently enrolled students or recent graduates (within 1 year)',
      'Teams must consist of 2-4 members maximum',
      'Each participant can only be part of one team',
      'Registration is completely free but seats are limited',
      'All team members must register individually',
      'Participants must bring their own laptops and chargers',
      'Valid student ID is mandatory for entry',
    ],
  },
  {
    icon: 'fas fa-trophy',
    title: 'Competition Rules',
    items: [
      'Event duration: 48 hours (Nov 15, 9:00 AM - Nov 17, 9:00 AM)',
      'Problem statements will be announced at the opening ceremony',
      'Teams can choose any problem statement from the given options',
      'All code must be written during the hackathon period',
      'Use of existing libraries and frameworks is allowed',
      'Pre-written code or solutions are strictly prohibited',
      'Internet access will be provided for research and development',
    ],
  },
  {
    icon: 'fas fa-code',
    title: 'Technical Guidelines',
    items: [
      'Any programming language or technology stack is allowed',
      'Projects must be hosted on GitHub with proper documentation',
      'README file must include setup instructions and team details',
      'Live demo of the project is mandatory during final presentation',
      'Source code must be available for review by judges',
      'External APIs and services can be used (free tiers recommended)',
      'Database schemas and wireframes should be documented',
    ],
  },
  {
    icon: 'fas fa-upload',
    title: 'Submission Guidelines',
    items: [
      'Final submission deadline: Nov 17, 8:00 AM (1 hour before presentations)',
      'Submit GitHub repository link via the official submission portal',
      'Include a 2-3 minute demo video showcasing your project',
      'Provide a brief project description (max 500 words)',
      'List all technologies and APIs used',
      'Late submissions will result in automatic disqualification',
      'Ensure all team members have access to the repository',
    ],
  },
  {
    icon: 'fas fa-balance-scale',
    title: 'Judging Criteria',
    items: [
      '<strong>Innovation & Creativity (25%):</strong> Uniqueness of idea and approach',
      '<strong>Technical Implementation (25%):</strong> Code quality and technical complexity',
      '<strong>User Experience (20%):</strong> Design, usability, and functionality',
      '<strong>Presentation (15%):</strong> Communication skills and demo quality',
      '<strong>Problem Solving (10%):</strong> How well the solution addresses the problem',
      '<strong>Completion (5%):</strong> Working prototype and feature completeness',
    ],
  },
  {
    icon: 'fas fa-handshake',
    title: 'Code of Conduct',
    items: [
      'Maintain respectful and professional behavior at all times',
      'No harassment, discrimination, or inappropriate conduct',
      'Collaboration between teams is encouraged during learning sessions',
      'Seeking help from mentors and organizers is allowed',
      'Plagiarism or cheating will result in immediate disqualification',
      'Follow venue rules and maintain cleanliness',
      "Organizers' decisions on all matters are final",
    ],
  },
  {
    icon: 'fas fa-medal',
    title: 'Prizes & Recognition',
    items: [
      '<strong>1st Place:</strong> ₹25,000 + Internship opportunities + Certificates',
      '<strong>2nd Place:</strong> ₹15,000 + Certificates + Swag kits',
      '<strong>3rd Place:</strong> ₹10,000 + Certificates + Swag kits',
      '<strong>Special Categories:</strong> Best UI/UX, Most Innovative, People\'s Choice',
      'All participants receive participation certificates',
      'Networking opportunities with industry professionals',
      'Winners will be featured on college website and social media',
    ],
  },
  {
    icon: 'fas fa-exclamation-triangle',
    title: 'Important Notes',
    items: [
      'Food and beverages will be provided throughout the event',
      'Accommodation will be arranged for outstation participants',
      'WiFi and power outlets will be available in all work areas',
      'Medical assistance will be available 24/7 during the event',
      'Photography and videography will be conducted for promotional purposes',
      'Organizers are not responsible for any loss or damage to personal belongings',
      'Event schedule may be subject to minor changes',
    ],
  },
]

export const Content = () => {
  return (
    <section className="rules-content">
      <div className="container">
        <div className="rules-grid">
          {ruleSections.map((section, index) => (
            <div className="rule-section" key={index}>
              <div className="rule-header">
                <i className={section.icon}></i>
                <h2>{section.title}</h2>
              </div>
              <div className="rule-content">
                <ul>
                  {section.items.map((item, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="agreement-section">
          <div className="agreement-box">
            <h3><i className="fas fa-check-circle"></i> Agreement</h3>
            <p>
              By registering for CodeCrush 2025, you agree to abide by all the above rules and regulations.
              Any violation may result in disqualification without prior notice.
            </p>
            <div className="agreement-buttons">
              <a href="/register" className="btn btn-primary">
                <i className="fas fa-user-plus"></i> I Agree - Register Now
              </a>
              <a href="/" className="btn btn-secondary">
                <i className="fas fa-home"></i> Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// export default Content
