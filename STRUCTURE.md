# Project Structure

## Complete File Tree

```
portfolio/
│
├── public/                          # Static assets
│   ├── favicon.svg                  # Website icon
│   ├── resume.pdf                   # Downloadable resume
│   ├── project-zomato.jpg          # Zomato project image
│   ├── project-placeholder-1.jpg   # Future project 1
│   ├── project-placeholder-2.jpg   # Future project 2
│   └── project-placeholder-3.jpg   # Future project 3
│
├── src/                            # Source code
│   │
│   ├── components/                 # React components
│   │   ├── About.jsx              # About section
│   │   ├── Contact.jsx            # Contact form & info
│   │   ├── CustomCursor.jsx       # Custom cursor animation
│   │   ├── Education.jsx          # Education timeline
│   │   ├── Footer.jsx             # Footer component
│   │   ├── Hero.jsx               # Hero/landing section
│   │   ├── Loader.jsx             # Loading screen
│   │   ├── Navbar.jsx             # Navigation bar
│   │   ├── Projects.jsx           # Projects showcase
│   │   ├── ScrollToTop.jsx        # Scroll to top button
│   │   └── Skills.jsx             # Skills section
│   │
│   ├── hooks/                      # Custom React hooks
│   │   └── useInView.js           # Intersection observer hook
│   │
│   ├── styles/                     # CSS stylesheets
│   │   ├── global.css             # Global styles & variables
│   │   ├── About.css              # About section styles
│   │   ├── Contact.css            # Contact section styles
│   │   ├── CustomCursor.css       # Cursor styles
│   │   ├── Education.css          # Education timeline styles
│   │   ├── Footer.css             # Footer styles
│   │   ├── Hero.css               # Hero section styles
│   │   ├── Loader.css             # Loading screen styles
│   │   ├── Navbar.css             # Navigation styles
│   │   ├── Projects.css           # Projects section styles
│   │   ├── ScrollToTop.css        # Scroll button styles
│   │   └── Skills.css             # Skills section styles
│   │
│   ├── App.jsx                     # Main app component
│   └── main.jsx                    # React entry point
│
├── server/                         # Backend server
│   ├── index.js                   # Express server & API
│   └── package.json               # Backend dependencies
│
├── index.html                      # HTML entry point
├── vite.config.js                 # Vite configuration
├── package.json                   # Frontend dependencies
├── .eslintrc.json                 # ESLint configuration
├── .gitignore                     # Git ignore rules
├── .env.example                   # Environment variables template
│
└── Documentation/                  # Project documentation
    ├── README.md                  # Main documentation
    ├── GET_STARTED.md            # Quick start guide
    ├── SETUP.md                  # Detailed setup
    ├── DEPLOYMENT.md             # Deployment guide
    ├── FEATURES.md               # Features documentation
    ├── PROJECT_OVERVIEW.md       # Project overview
    ├── QUICK_REFERENCE.md        # Quick reference
    ├── CHANGELOG.md              # Version history
    ├── STRUCTURE.md              # This file
    └── LICENSE                   # MIT License
```

## Component Hierarchy

```
App
├── Loader (conditional)
├── CustomCursor
├── Navbar
├── Main
│   ├── Hero
│   ├── About
│   ├── Skills
│   ├── Education
│   ├── Projects
│   └── Contact
├── Footer
└── ScrollToTop
```

## Data Flow

```
User Interaction
      ↓
   Component
      ↓
   State Update
      ↓
   Re-render
      ↓
   Animation Trigger
```

## Contact Form Flow

```
User fills form
      ↓
Frontend validation
      ↓
POST to /api/contact
      ↓
Backend receives data
      ↓
Nodemailer sends email
      ↓
Response to frontend
      ↓
Success/Error message
```

## Styling Architecture

```
global.css (Variables & Base)
      ↓
Component-specific CSS
      ↓
Inline styles (Framer Motion)
```

## Animation Flow

```
Page Load
      ↓
Loader Animation (2s)
      ↓
Hero Fade In
      ↓
Scroll Detection
      ↓
Section Animations
      ↓
Interaction Animations
```

## Build Process

```
Source Files (src/)
      ↓
Vite Build Process
      ↓
Optimization & Bundling
      ↓
Output (dist/)
      ↓
Deployment
```

## Dependency Tree

### Frontend Dependencies
```
react (Core)
├── react-dom
└── react-router-dom

framer-motion (Animations)

react-icons (Icons)
├── fa (Font Awesome)
└── si (Simple Icons)
```

### Backend Dependencies
```
express (Server)
├── cors (CORS handling)
├── dotenv (Environment variables)
└── nodemailer (Email service)
```

### Dev Dependencies
```
vite (Build tool)
├── @vitejs/plugin-react
└── eslint (Code quality)
```

## State Management

```
Component State (useState)
      ↓
Local component data
      ↓
No global state needed
```

## Routing Structure

```
/ (Single Page Application)
├── #home
├── #about
├── #skills
├── #education
├── #projects
└── #contact
```

## API Endpoints

```
Backend Server (Port 5000)
│
├── GET  /health
│   └── Returns server status
│
└── POST /api/contact
    ├── Accepts: { name, email, message }
    └── Returns: { message } or { error }
```

## Environment Variables

```
.env (Root)
├── PORT=5000
├── EMAIL_USER=email@gmail.com
└── EMAIL_PASS=app-password
```

## CSS Variables

```
:root
├── --primary: #667eea
├── --secondary: #764ba2
├── --accent: #f093fb
├── --dark-bg: #0a0e27
├── --dark-secondary: #151a35
├── --dark-tertiary: #1e2442
├── --text-primary: #ffffff
├── --text-secondary: #a0aec0
├── --text-muted: #718096
├── --success: #48bb78
├── --gradient: linear-gradient(...)
└── --gradient-hover: linear-gradient(...)
```

## Responsive Breakpoints

```
Mobile:    < 480px
Tablet:    481px - 768px
Desktop:   769px - 968px
Large:     > 968px
```

## Performance Optimization

```
Code Splitting
      ↓
Lazy Loading (Ready)
      ↓
Image Optimization
      ↓
Minification
      ↓
Caching Strategy
```

## Security Layers

```
Environment Variables
      ↓
Input Validation
      ↓
CORS Configuration
      ↓
Error Handling
      ↓
Secure Email Handling
```

## Deployment Architecture

```
GitHub Repository
      ↓
Frontend → Vercel
      ↓
Backend → Railway
      ↓
Production URLs
```

## File Size Guidelines

| Asset Type | Max Size | Recommended |
|------------|----------|-------------|
| Images | 500KB | 200KB |
| Resume PDF | 2MB | 500KB |
| JS Bundle | 500KB | 300KB |
| CSS Bundle | 100KB | 50KB |

## Browser Compatibility

```
Modern Browsers (2023+)
├── Chrome 90+
├── Firefox 88+
├── Safari 14+
├── Edge 90+
└── Mobile Browsers
```

## Development Workflow

```
1. Edit Source Files
      ↓
2. Hot Module Reload
      ↓
3. Test in Browser
      ↓
4. Commit Changes
      ↓
5. Build Production
      ↓
6. Deploy
```

## Testing Checklist

```
□ Component Rendering
□ Navigation Links
□ Form Validation
□ API Integration
□ Responsive Design
□ Animation Performance
□ Cross-browser Testing
□ Accessibility
□ SEO Elements
□ Performance Metrics
```

---

This structure provides a scalable, maintainable, and production-ready portfolio website.
