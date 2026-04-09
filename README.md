# Scribble - Design Showcase Platform

A modern, feature-rich design showcase platform inspired by Dribbble, built with React. Scribble allows designers to showcase their work, connect with other creatives, participate in challenges, and find job opportunities.

## 🚀 Features

### Core Features
- **User Authentication** - Sign up, login, and profile management with localStorage persistence
- **Design Showcase** - Browse and filter 126+ design shots across 8 categories
- **Dynamic Notifications** - Real-time notification system with badge counts
- **Profile Management** - Editable user profiles with skills, bio, and portfolio
- **Responsive Design** - Fully responsive across all devices

### Pages & Sections

#### Explore
- **Shots Page** - Grid view of design work with filters (All, New, Popular, 8 categories)
- Interactive features: Like, Save, Bookmark (login protected)
- Real Unsplash images for authentic design showcase

#### Hire Talent
- **Browse Designers** - 10 Indian designers with profiles, stats, and contact options
- **Explore Services** - 8 pre-packaged design services with ratings and pricing
- **Project Brief** - Complete form to submit project requirements

#### Get Hired
- **Job Listings** - 8 design job opportunities with filters (Full-time, Part-time, Freelance, Remote)
- Indian locations and salary ranges in rupees

#### Community
- **Blog** - 8 blog posts with categories and filters
- **Playoffs** - 8 creative challenges with prizes, deadlines, and participant counts
- **Help Center** - 10 FAQs, 6 help categories, and support contact options

#### User Features
- **Messages** - Inbox with filter options
- **Notifications** - Dynamic notification system with mark as read/delete
- **Profile** - Editable profile with stats, shots, and personal information
- **Create/Upload** - Drag-and-drop file upload with preview
- **Pro Subscription** - Pricing page with monthly/yearly billing toggle

## 🛠️ Tech Stack

- **React** - Frontend framework
- **React Router** - Navigation and routing
- **Framer Motion** - Animations and transitions
- **Lucide React** - Icon library
- **Context API** - State management (Auth & Notifications)
- **CSS3** - Styling with custom properties

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Amit162-cloud/Scribble.git
cd Scribble
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Deployment

### Netlify
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
   - **Branch:** `main`
3. Add environment variable (optional):
   - **Key:** `CI`
   - **Value:** `false`
4. Deploy!

### Vercel
1. Import your GitHub repository to Vercel
2. Vercel auto-detects Create React App settings
3. Deploy!

## 📁 Project Structure

```
scribble/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── NotificationContext.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── ShotsPage.js
│   │   ├── LoginPage.js
│   │   ├── SignUpPage.js
│   │   ├── ProfilePage.js
│   │   ├── DesignersPage.js
│   │   ├── ServicesPage.js
│   │   ├── ProjectBriefPage.js
│   │   ├── GetHiredPage.js
│   │   ├── BlogPage.js
│   │   ├── PlayoffsPage.js
│   │   ├── HelpCenterPage.js
│   │   ├── MessagesPage.js
│   │   ├── NotificationsPage.js
│   │   ├── CreatePage.js
│   │   ├── ProPage.js
│   │   └── [corresponding CSS files]
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Key Features Breakdown

### Authentication System
- Context-based authentication
- localStorage persistence
- Protected routes
- Dynamic navbar based on auth state

### Notification System
- Dynamic badge count
- Mark as read/unread
- Delete notifications
- Filter by type (All, Unread, Likes, Comments)

### Profile Management
- Editable fields: name, bio, location, website, specialty
- Skills management (add/remove)
- Experience and availability settings
- Portfolio shots display

### Design Shots
- 126 posts across 8 categories
- Filter tabs: All, New, Popular, + categories
- Interactive actions: Like, Save, Bookmark
- Real Unsplash images

## 🔧 Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Amit Kumar**
- GitHub: [@Amit162-cloud](https://github.com/Amit162-cloud)

## 🙏 Acknowledgments

- Design inspiration from Dribbble
- Images from Unsplash
- Icons from Lucide React
- Built with Create React App

---

Made with ❤️ by Amit Kumar
