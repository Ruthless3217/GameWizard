# 🎮 RETRO-GRADE GAME SHOP

A stunning retro gaming e-commerce website with **React.js** frontend, **Express.js + PostgreSQL** backend, complete with animated retro game characters and hidden easter eggs!

## ✨ Features

### 🎨 Retro Aesthetics
- **CRT Screen Effects**: Authentic scanlines and phosphor glow
- **Neon Color Palette**: Vibrant cyan, magenta, yellow, and green
- **Pixel Art Styling**: 8-bit borders and retro fonts (Press Start 2P, VT323)
- **Arcade Buttons**: Classic arcade cabinet-style UI elements

### 🕹️ Animated Characters
- **Pac-Man**: Chomping animation moving across the screen
- **Ghosts**: Floating red, pink, and cyan ghosts chasing Pac-Man
- **Space Invaders**: Classic alien formation moving across the page
- **Floating Coins**: Spinning golden coins with star icons

### 🎁 Hidden Easter Eggs
1. **Konami Code** (↑↑↓↓←→←→BA): Unlocks 30% discount on all games!
2. **Hidden Pac-Man Game**: Click the logo 5 times to play a mini Pac-Man game
3. **Logo Click Counter**: Secret interaction tracking
4. **Retro Sound Effects**: 8-bit beeps when easter eggs activate

### 🛒 E-Commerce Features
- Game browsing with category filters (Arcade, 8-bit, 16-bit)
- Search functionality
- Discount pricing display
- Responsive grid layout
- Shopping cart (UI ready)

## 🚀 Tech Stack

**Frontend:**
- React.js 18
- React Router DOM
- Axios
- Vite (dev server)
- Custom CSS with retro design system

**Backend:**
- Node.js
- Express.js
- PostgreSQL (pg)
- CORS enabled
- RESTful API

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- PostgreSQL (v12+)
- npm or yarn

### Setup Instructions

1. **Clone or navigate to the project**
   ```bash
   cd c:\Users\yashr\OneDrive\Desktop\Yash\GameWizard\retro-grade-shop
   ```

2. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb retro_grade_shop
   
   # Run the schema
   psql -d retro_grade_shop -f server/database.sql
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Configure environment variables**
   - Edit `server/.env` with your PostgreSQL credentials
   ```
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=retro_grade_shop
   DB_PASSWORD=your_password
   DB_PORT=5432
   PORT=5000
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```

6. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

## 🎮 Running the Application

### Start Backend Server
```bash
cd server
npm run dev
```
Server runs on: http://localhost:5000

### Start Frontend Dev Server
```bash
cd client
npm run dev
```
Frontend runs on: http://localhost:5173

## 🎯 Easter Eggs Guide

### 1. Konami Code
- Press the following keys in sequence: `↑` `↑` `↓` `↓` `←` `→` `←` `→` `B` `A`
- Unlocks: **30% discount** on all games!
- Watch for the glowing notification and retro sound effect

### 2. Hidden Pac-Man Game
- Click the "RETRO-GRADE" logo **5 times** quickly
- Opens a playable Pac-Man mini-game
- Use **arrow keys** to move
- Press **ESC** to close

### 3. Logo Animation
- Hover over the logo to see glitch effects
- Logo brackets pulse continuously

### 4. Character Animations
- Pac-Man chomps across the screen every 20 seconds
- Ghosts float and chase Pac-Man
- Space Invaders move in formation
- Coins spin and float continuously

## 📂 Project Structure

```
retro-grade-shop/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── GameCard.jsx
│   │   │   ├── RetroCharacters.jsx
│   │   │   ├── KonamiCode.jsx
│   │   │   └── HiddenPacMan.jsx
│   │   ├── pages/
│   │   │   └── HomePage.jsx
│   │   ├── styles/
│   │   │   └── index.css   # Global retro design system
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── gamesController.js
│   │   ├── routes/
│   │   │   └── games.js
│   │   ├── server.js
│   │   └── seedData.js
│   ├── database.sql
│   ├── .env
│   └── package.json
│
└── README.md
```

## 🎨 Design System

### Color Palette
- **Neon Cyan**: `#00f3ff` - Primary accent
- **Neon Magenta**: `#ff00ff` - Secondary accent
- **Neon Yellow**: `#ffff00` - Highlights
- **Neon Green**: `#39ff14` - Success states
- **Coin Gold**: `#ffd700` - Pricing
- **Background Dark**: `#0a0a0f` - Main background

### Fonts
- **Headers**: Press Start 2P (Google Fonts)
- **Body**: VT323 (Google Fonts)

### Effects
- CRT scanlines overlay
- Text glow/shadow effects
- Pixel art borders
- Hover animations
- Glitch effects

## 🎮 Games Included

The database is seeded with 12 classic retro games:
1. PAC-MAN (1980)
2. Space Invaders (1978)
3. Donkey Kong (1981)
4. Super Mario Bros. (1985)
5. The Legend of Zelda (1986)
6. Sonic the Hedgehog (1991)
7. Street Fighter II (1991)
8. Tetris (1984)
9. Mega Man 2 (1988)
10. Galaga (1981)
11. Castlevania (1986)
12. Mortal Kombat (1992)

## 🔧 API Endpoints

- `GET /api/games` - Get all games (with optional filters: ?category=, ?era=, ?search=)
- `GET /api/games/:id` - Get single game
- `POST /api/games` - Add new game
- `PUT /api/games/:id` - Update game
- `DELETE /api/games/:id` - Delete game
- `GET /api/health` - Health check

## 🎯 Future Enhancements

- Shopping cart persistence
- User authentication
- Order processing
- Payment integration
- More easter eggs!
- Additional retro characters
- Sound effects toggle
- 8-bit background music

## 📝 License

MIT License - Feel free to use this project!

## 🎮 INSERT COIN TO START!

Enjoy this nostalgic trip back to the golden age of gaming! 🕹️✨
