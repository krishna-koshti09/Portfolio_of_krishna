# Krishna Koshti - Portfolio Website

A modern, production-ready portfolio website built with the MERN stack featuring smooth animations, glassmorphism design, and a fully functional contact form.

## Features

- Modern, premium UI with dark theme and gradient accents
- Smooth animations using Framer Motion
- Glassmorphism card effects
- Custom cursor animation
- Typing animation in hero section
- Animated skill progress bars
- Vertical timeline for education
- Project showcase with tech stack badges
- Fully functional contact form with backend API
- Responsive design (mobile-first)
- SEO optimized
- Loading screen animation
- Scroll to top button

## Tech Stack

### Frontend
- React 18
- Vite
- Framer Motion
- React Icons
- React Router DOM

### Backend
- Node.js
- Express
- Nodemailer
- CORS

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

3. Start the development server:
```bash
npm run dev
```

4. In a separate terminal, start the backend server:
```bash
npm run server
```

## Build for Production

```bash
npm run build
```

## Project Structure

```
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   ├── global.css
│   │   ├── About.css
│   │   ├── Contact.css
│   │   ├── CustomCursor.css
│   │   ├── Education.css
│   │   ├── Footer.css
│   │   ├── Hero.css
│   │   ├── Loader.css
│   │   ├── Navbar.css
│   │   ├── Projects.css
│   │   ├── ScrollToTop.css
│   │   └── Skills.css
│   ├── App.jsx
│   └── main.jsx
├── server/
│   └── index.js
└── package.json
```

## Customization

### Update Personal Information
- Edit contact details in `src/components/Contact.jsx`
- Update LinkedIn URL in the Contact section
- Replace project images in the `public` folder
- Add your resume PDF as `public/resume.pdf`

### Email Configuration
For Gmail, you need to:
1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password in your `.env` file

## Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder

### Backend (Heroku/Railway)
1. Deploy the `server` folder
2. Set environment variables
3. Update the API endpoint in `src/components/Contact.jsx`

## License

© 2025 Krishna Koshti. All rights reserved.
