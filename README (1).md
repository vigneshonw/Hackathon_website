# Gaming Hackathon Website Setup Guide

## Project Overview
This is a complete 3D gaming-style hackathon registration website for your college. The website features impressive visual effects, particle animations, and a modern gaming aesthetic.

## Files Included
1. **index.html** - Main landing page with hero section and event overview
2. **rules.html** - Comprehensive rules and regulations page
3. **register.html** - Registration page with Google Forms integration
4. **style.css** - Complete styling with 3D effects and gaming theme
5. **script.js** - JavaScript for animations and interactivity

## Features
- ✨ 3D gaming-style UI with neon glow effects
- 🎮 Particle background animations
- 📱 Fully responsive design
- ⏰ Real-time countdown timer
- 🎯 Interactive hover effects
- 🔥 Smooth animations and transitions
- 📋 Google Forms integration ready
- 🎨 Gaming-inspired color scheme (cyan, magenta, yellow)

## Setup Instructions

### 1. File Structure
Create the following folder structure:
```
hackathon-website/
├── index.html
├── rules.html
├── register.html
├── style.css
├── script.js
└── README.md (this file)
```

### 2. Google Forms Integration
To integrate your registration form:

1. Create a Google Form with required fields:
   - Full Name
   - Email Address
   - Phone Number
   - College/University
   - Year of Study
   - Programming Experience
   - Team Status
   - Technology Preferences
   - Dietary Restrictions

2. In Google Forms, click "Send" → Click the embed icon (`</>`)

3. Copy the iframe code and replace the placeholder in `register.html`:
```html
<iframe 
    src="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true" 
    width="100%" 
    height="800" 
    frameborder="0" 
    marginheight="0" 
    marginwidth="0">
    Loading…
</iframe>
```

### 3. Customization

#### Update Event Details
In `index.html` and other pages, update:
- Event name: "CodeCrush 2025"
- Dates: November 15-17, 2025
- Venue: Your college name and location
- Contact information
- Prize pool amount

#### Countdown Timer
In `script.js`, update the countdown date:
```javascript
const countDownDate = new Date("Nov 15, 2025 09:00:00").getTime();
```

#### Colors and Branding
The website uses CSS custom properties for easy customization. In `style.css`, modify:
```css
:root {
    --primary-color: #00ffff;    /* Cyan */
    --secondary-color: #ff00ff;  /* Magenta */
    --accent-color: #ffff00;     /* Yellow */
    /* Add your college colors here */
}
```

### 4. Dependencies
The website uses these external libraries (already included via CDN):
- **Particles.js** - For background particle effects
- **Font Awesome** - For icons
- **Google Fonts** - Orbitron and Rajdhani fonts

### 5. Browser Compatibility
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## Advanced Features

### Particle System
The particle background is fully customizable in `script.js`. You can modify:
- Number of particles
- Colors
- Connection lines
- Movement speed
- Interaction effects

### 3D Effects
The website includes CSS 3D transforms for:
- Rotating cube animation
- Card hover effects
- Button interactions
- Text glow effects

### Responsive Design
The website is fully responsive with breakpoints at:
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 1200px and above

## Performance Optimization
- Throttled scroll events
- Debounced resize events
- CSS animations using GPU acceleration
- Optimized particle count for mobile devices

## Troubleshooting

### Particles Not Loading
If particle effects don't work:
1. Check browser console for errors
2. Ensure particles.js CDN is accessible
3. Verify JavaScript is enabled

### Form Not Submitting
If Google Forms integration isn't working:
1. Verify the iframe src URL is correct
2. Check that the form is set to "Public"
3. Test the form outside the iframe first

### Mobile Issues
If mobile layout has problems:
1. Check viewport meta tag is present
2. Test on actual devices, not just browser dev tools
3. Verify touch events are working

## Hosting Options
You can host this website on:
- **GitHub Pages** (Free)
- **Netlify** (Free tier available)
- **Vercel** (Free tier available)
- **Your college server**

## SEO Optimization
The website includes:
- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for images (add as needed)

## Security Considerations
- All external CDNs use HTTPS
- No sensitive data processed on frontend
- Google Forms handles data collection securely

## Support
For technical issues:
1. Check browser console for errors
2. Validate HTML/CSS
3. Test JavaScript functionality
4. Contact your technical team

## Credits
- Particle effects: Particles.js library
- Icons: Font Awesome
- Fonts: Google Fonts (Orbitron, Rajdhani)
- Inspiration: Modern gaming UI designs

---

**Happy Hacking! 🚀**