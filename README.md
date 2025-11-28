# 💕 LovePoints

A beautiful, modern web application for couples to nurture their relationship through a gamified points system. Send love points, track achievements, manage wishlists, and build your connection one point at a time.

![LovePoints](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38bdf8)

## ✨ Features

### 🏠 Dashboard
- **Love Card Balance**: View your received love points with beautiful animations
- **Level Progress**: Track your partnership level and progress toward the next level
- **Stats Grid**: Monitor points sent, points received, current streak, and total together
- **Quick Actions**: Easy access to all main features
- **Whiteboard**: Shared media space for couples

### 💌 Send Points
- Send love points to your partner with custom messages
- Choose from different categories (gesture, date, surprise, etc.)
- Real-time chat integration
- Celebration animations on successful sends

### 🎁 Wishlist
- Create and manage wishlist items
- Set point requirements for each wish
- Track progress toward fulfilling wishes
- Categorize wishes (date, gift, experience, etc.)
- Lock/unlock items based on point requirements

### 🏆 Achievements
- Unlock achievements as you progress
- Track milestone achievements
- Beautiful achievement cards with progress indicators

### 👤 Profile
- Manage your profile information
- Set custom nicknames for your partner
- Invite your partner to join
- View partnership details

### 💬 Chat
- Real-time messaging with your partner
- Integrated chat box in multiple views
- Message history and timestamps

### 🎨 Design
- **Liquid gradient backgrounds** with animated orbs
- **Glass morphism** UI elements
- **Smooth animations** powered by Framer Motion
- **Responsive design** for all screen sizes
- **Modern UI/UX** with intuitive navigation

## 🛠️ Tech Stack

### Core
- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and dev server
- **React Router 6.20.0** - Client-side routing

### State Management & Data Fetching
- **TanStack Query (React Query) 5.14.0** - Server state management and data fetching

### Styling
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

### UI & Animations
- **Framer Motion 10.16.16** - Animation library
- **Lucide React 0.294.0** - Icon library

### Utilities
- **date-fns 2.30.0** - Date formatting and manipulation

## 📁 Project Structure

```
code_base/
├── api/
│   └── base44Client.js          # API client (mock implementation)
├── components/
│   ├── chat/
│   │   └── ChatBox.jsx          # Chat component
│   ├── dashboard/
│   │   ├── LevelProgress.jsx    # Level progress indicator
│   │   ├── LoveCardBalance.jsx  # Points balance card
│   │   ├── QuickActions.jsx     # Quick action buttons
│   │   ├── RecentActivity.jsx   # Recent activity feed
│   │   └── StatsGrid.jsx        # Statistics grid
│   ├── profile/
│   │   └── NicknameEditor.jsx   # Nickname editor component
│   ├── ui/                      # Reusable UI components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── dialog.jsx
│   │   ├── input.jsx
│   │   ├── progress.jsx
│   │   ├── select.jsx
│   │   └── textarea.jsx
│   └── whiteboard/
│       └── Whiteboard.jsx        # Shared media whiteboard
├── entities/                    # Entity schemas (JSON)
│   ├── Achievement.json
│   ├── ChatMessage.json
│   ├── LovePoint.json
│   ├── MoodEntry.json
│   ├── Partnership.json
│   ├── Quest.json
│   ├── SharedMedia.json
│   └── WishlistItem.json
├── pages/                       # Page components
│   ├── Achievements.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   ├── SendPoints.jsx
│   └── Wishlist.jsx
├── utils/
│   └── index.js                 # Utility functions
├── App.jsx                      # Main app component with routing
├── Layout.jsx                   # App layout with navigation
├── main.jsx                     # Application entry point
├── index.html                   # HTML template
├── index.css                    # Global styles
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16.x or higher
- **npm** 7.x or higher (or **yarn** / **pnpm**)

### Installation

1. **Clone the repository** (or navigate to the project directory)

```bash
cd code_base
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ⚙️ Configuration

### Vite Configuration

The project uses Vite with the following configuration:

- **Path Aliases**: `@/` maps to the project root
- **Port**: Development server runs on port 3000
- **Auto-open**: Browser opens automatically on server start

### Tailwind CSS

Tailwind is configured to scan all `.jsx`, `.js`, `.tsx`, and `.ts` files for class names. The configuration can be customized in `tailwind.config.js`.

### Path Aliases

The project uses `@/` as an alias for the root directory. This allows imports like:

```javascript
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
```

## 🔌 API Integration

### Base44 Client

The project currently uses a **mock implementation** of the Base44 API client located in `api/base44Client.js`. This mock client provides:

- In-memory data storage
- Simulated API delays
- Full CRUD operations for all entities
- Authentication mock

### Replacing with Real API

To connect to your actual Base44 API:

1. Replace the contents of `api/base44Client.js` with your real API client
2. Ensure the client exports a `base44` object with the same structure:
   - `base44.auth.me()` - Get current user
   - `base44.entities.*.filter()` - Filter entities
   - `base44.entities.*.create()` - Create entity
   - `base44.entities.*.update()` - Update entity
   - `base44.entities.*.delete()` - Delete entity

### Entity Types

The application works with the following entity types:

- **Partnership** - Relationship between two users
- **LovePoint** - Points sent between partners
- **WishlistItem** - Items in the wishlist
- **Achievement** - Unlocked achievements
- **ChatMessage** - Chat messages
- **SharedMedia** - Shared media items
- **User** - User profiles

Entity schemas are defined in the `entities/` directory as JSON files.

## 🎨 Styling Guide

### Design System

The application uses a cohesive design system with:

- **Color Palette**: Pink, purple, blue, orange, and yellow gradients
- **Glass Morphism**: Translucent cards with backdrop blur
- **Animations**: Smooth transitions and micro-interactions
- **Typography**: Clean, modern sans-serif fonts

### Custom CSS Classes

The application defines several custom CSS classes in `Layout.jsx`:

- `.liquid-bg` - Animated gradient background
- `.glass-effect` - Glass morphism effect
- `.glass-card` - Glass card container
- `.liquid-orb` - Floating orb animation

### Tailwind Utilities

The project uses Tailwind CSS utility classes extensively. Common patterns:

- `glass-card` - Glass morphism card
- `glass-effect` - Glass effect background
- `rounded-3xl` - Large border radius
- `text-white/80` - White text with 80% opacity

## 📱 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Dashboard | Main dashboard with overview |
| `/send` | SendPoints | Send love points to partner |
| `/wishlist` | Wishlist | Manage wishlist items |
| `/achievements` | Achievements | View unlocked achievements |
| `/profile` | Profile | User profile and settings |

Routes are defined in `App.jsx` using React Router.

## 🧩 Components

### Page Components

- **Dashboard.jsx** - Main dashboard page
- **SendPoints.jsx** - Send points page
- **Wishlist.jsx** - Wishlist management page
- **Achievements.jsx** - Achievements page
- **Profile.jsx** - Profile page

### Reusable Components

- **Layout.jsx** - App layout with navigation
- **ChatBox.jsx** - Chat component
- **Whiteboard.jsx** - Shared media whiteboard
- **UI Components** - Button, Input, Select, Dialog, etc.

## 🔧 Development

### Adding New Pages

1. Create a new component in `pages/`
2. Add the route in `App.jsx`
3. Add navigation item in `Layout.jsx`
4. Update `utils/index.js` with the new route

### Adding New Components

1. Create component in appropriate directory under `components/`
2. Export as default or named export
3. Import where needed using path aliases

### State Management

The project uses:
- **React Query** for server state
- **React Hooks** (useState, useEffect) for local state
- No global state management library (Redux, Zustand, etc.)

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

The production build will be output to the `dist/` directory.

## 🐛 Troubleshooting

### Common Issues

**Issue**: Vite can't parse JSX in `.js` files
- **Solution**: Rename files containing JSX to `.jsx` extension

**Issue**: Import errors with `@/` alias
- **Solution**: Ensure `vite.config.js` has the correct alias configuration

**Issue**: Styles not applying
- **Solution**: Check that `index.css` is imported in `main.jsx` and Tailwind directives are present

**Issue**: API calls failing
- **Solution**: Check `api/base44Client.js` and ensure it matches your API structure

## 📝 Code Style

- Use **functional components** with hooks
- Use **JSX** for all React components
- Follow **React best practices**
- Use **ES6+** JavaScript features
- Prefer **named exports** for utilities
- Use **default exports** for components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👥 Authors

- **Your Name** - Initial work

## 🙏 Acknowledgments

- **Base44** - Backend API platform
- **Vite** - Fast build tool
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide** - Icon library

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

Made with 💕 for couples everywhere

