# Scribble - Design Showcase Platform

A modern, interactive design showcase platform inspired by Dribbble, built with React and Framer Motion.

## Features

- **Landing Page** with animated hero section and featured design showcase
- **Shots Gallery** with filterable design grid and interactive cards
- **Authentication Pages** (Sign Up & Login) with beautiful UI and animations
- **Interactive Navigation** with dropdown menus and smooth transitions
- **Responsive Design** that works on all devices
- **Smooth Animations** powered by Framer Motion
- **Modern UI** with gradients, shadows, and hover effects

## Tech Stack

- React 18
- React Router DOM for navigation
- Framer Motion for animations
- Lucide React for icons
- CSS3 with modern features

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
scribble/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── HomePage.css
│   │   ├── ShotsPage.js
│   │   ├── ShotsPage.css
│   │   ├── SignUpPage.js
│   │   ├── LoginPage.js
│   │   └── AuthPages.css
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Pages

### Home Page (`/`)
- Hero section with animated title and search
- Featured design card with 3D speaker animation
- Popular tags for quick navigation
- Call-to-action section

### Shots Page (`/shots`)
- Filterable design grid
- Category tabs (Popular, Discover, Animation, Branding, etc.)
- Interactive shot cards with hover effects
- Like and view counts
- Author information with PRO badges

### Sign Up Page (`/signup`)
- Full-featured registration form
- Social login option (Google)
- Form validation
- Animated feature highlights

### Login Page (`/login`)
- Email and password login
- Remember me option
- Forgot password link
- Platform statistics display

## Key Features

### Animations
- Page transitions with Framer Motion
- Hover effects on cards and buttons
- Smooth dropdown menus
- Floating speaker animation
- Staggered grid animations

### Interactive Elements
- Search functionality with tags
- Category filtering
- Dropdown navigation menus
- Password visibility toggle
- Social authentication buttons

### Design Highlights
- Modern gradient backgrounds
- Glassmorphism effects
- Smooth shadows and borders
- Responsive grid layouts
- Professional color scheme

## Customization

### Colors
The main brand colors are defined in the CSS:
- Primary: `#ea4c89` (Pink)
- Dark: `#0d0c22` (Almost Black)
- Light: `#f8f9fc` (Light Gray)

### Animations
Adjust animation timing in Framer Motion components:
```javascript
transition={{ duration: 0.8, delay: 0.2 }}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

## Credits

Design inspiration from Dribbble
Built with ❤️ using React and Framer Motion
