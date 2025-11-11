# 🚦 Smart Traffic IoT Management System

A modern, real-time IoT-based traffic management web application built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Real-time Dashboard** - Monitor traffic flow and system metrics
- **Live Map View** - Interactive traffic visualization
- **Analytics** - Comprehensive traffic data analysis
- **Control Panel** - Manage traffic signals and system controls
- **Emergency Response** - Priority routing for emergency vehicles
- **Traffic Planner** - Schedule and optimize traffic patterns
- **Settings** - Customizable application preferences

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Fast build tool with Rolldown
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

## 🎨 Design Features

- **Glass Morphism** - Modern UI with backdrop blur effects
- **Dark Theme** - Eye-friendly dark color scheme
- **Smooth Animations** - Page transitions and hover effects
- **Responsive Design** - Mobile-first approach (320px to 1920px+)
- **Custom Scrollbar** - Themed scrollbar styling
- **Glow Effects** - Cyberpunk-inspired visual effects

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── Footer.jsx
│   └── Layout.jsx
├── pages/           # Page components
│   ├── Dashboard.jsx
│   ├── MapView.jsx
│   ├── Analytics.jsx
│   ├── ControlPanel.jsx
│   ├── Emergency.jsx
│   ├── Planner.jsx
│   └── Settings.jsx
├── context/         # React Context providers
│   └── ThemeContext.jsx
├── hooks/           # Custom React hooks
│   └── useResponsive.js
├── utils/           # Helper functions
│   └── helpers.js
├── assets/          # Static assets
└── App.jsx          # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Traffic
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Color Palette

- **Primary**: #2C7BE5 (Bright Blue)
- **Secondary**: #28A745 (Signal Green)
- **Accent**: #FFC107 (Amber Yellow)
- **Error**: #DC3545 (Red)
- **Background**: #0F172A (Dark Navy)
- **Card**: #1E293B (Slate)
- **Glow**: #00FFFF (Cyan)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: 1024px - 1920px
- Large Desktop: > 1920px

## 🔮 Future Enhancements

- Real-time WebSocket integration
- Map API integration (Google Maps/Mapbox)
- Advanced analytics with Chart.js
- User authentication
- Multi-language support
- PWA capabilities

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Built with ❤️ for Smart Cities

---

**Version**: 1.0.0
