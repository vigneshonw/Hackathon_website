import React from 'react'
import '../../style.css' // Make sure your styles are imported

const Rform = () => {
  return (
    <div className="form-container">
      <div className="form-header">
        <h2><i className="fas fa-clipboard-list"></i> Registration Form</h2>
        <p>Please fill out all required fields carefully</p>
      </div>

      <div className="google-form-container">
        <div className="form-placeholder">
          <i className="fas fa-clipboard-list"></i>
          <h3>Google Form Integration</h3>
          <p>To integrate your Google Form:</p>
          <ol className="integration-steps">
            <li>Create your Google Form with the required fields</li>
            <li>Go to your Google Form and click "Send"</li>
            <li>Click the embed icon (&lt;/&gt;)</li>
            <li>Copy the iframe code</li>
            <li>Replace this placeholder with the iframe code</li>
          </ol>

          <div className="sample-iframe">
            <div className="demo-form">
              <h4>Demo Registration Form</h4>
              <p><strong>Note:</strong> This is a demo form. Replace with your actual Google Form.</p>

              <form className="sample-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Enter your full name" required />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="Enter your email" required />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" placeholder="Enter your phone number" required />
                </div>

                <div className="form-group">
                  <label>College/University *</label>
                  <input type="text" placeholder="Enter your institution name" required />
                </div>

                <div className="form-group">
                  <label>Year of Study *</label>
                  <select required>
                    <option value="">Select Year</option>
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                    <option value="graduate">Graduate</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Programming Experience *</label>
                  <select required>
                    <option value="">Select Experience Level</option>
                    <option value="beginner">Beginner (0-1 years)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="advanced">Advanced (3+ years)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Team Status *</label>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input type="radio" name="team_status" value="individual" required />
                      <span>Individual (need team matching)</span>
                    </label>
                    <label className="radio-option">
                      <input type="radio" name="team_status" value="partial" required />
                      <span>Partial team (need more members)</span>
                    </label>
                    <label className="radio-option">
                      <input type="radio" name="team_status" value="complete" required />
                      <span>Complete team</span>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label>Preferred Technology Stack</label>
                  <div className="checkbox-group">
                    {['Web Development', 'Mobile Development', 'AI/Machine Learning', 'Blockchain', 'IoT', 'Game Development'].map((tech, index) => (
                      <label className="checkbox-option" key={index}>
                        <input type="checkbox" value={tech.toLowerCase().replace(/ /g, '-')} />
                        <span>{tech}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Dietary Restrictions</label>
                  <textarea placeholder="Any dietary restrictions or allergies?" />
                </div>

                <div className="form-group">
                  <label className="checkbox-option agreement">
                    <input type="checkbox" required />
                    <span>I agree to the <a href="rules.html" target="_blank">rules and regulations</a> *</span>
                  </label>
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-paper-plane"></i> Submit Registration
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rform
