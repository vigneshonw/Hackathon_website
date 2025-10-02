import React from 'react'
import '../../style.css' // Make sure your styles are imported

const Rins = () => {
  const steps = [
    {
      number: '1',
      title: 'Fill the Form',
      description:
        'Complete the Google Form with all required details including team information and project preferences.',
    },
    {
      number: '2',
      title: 'Team Formation',
      description:
        'Form teams of 2-4 members. Individual participants will be helped with team matching.',
    },
    {
      number: '3',
      title: 'Confirmation',
      description:
        "You'll receive a confirmation email with event details and next steps within 24 hours.",
    },
  ]

  return (
    <div className="register-instructions">
      <h2>
        <i className="fas fa-info-circle"></i> Registration Instructions
      </h2>
      <div className="instruction-grid">
        {steps.map((step, index) => (
          <div className="instruction-card" key={index}>
            <div className="step-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Rins
