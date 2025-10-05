# 🎮 Interactive Tic-Tac-Toe Game

A modern, interactive Tic-Tac-Toe game built with React.js featuring stunning animations, AI opponent, and persistent score tracking.

## 🌟 Features

### Core Game Features
- **Two Game Modes**: Play against a friend or challenge the computer AI
- **Smart AI Opponent**: Computer opponent with strategic thinking (tries to win, blocks player moves)
- **Score Tracking**: Persistent scoreboard that saves your progress
- **Game Statistics**: Track wins, losses, draws, and total games played
- **Local Storage**: Your scores are automatically saved and restored between sessions

### UI/UX Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful Animations**: Smooth transitions and hover effects
- **Modern Gradient Design**: Eye-catching color schemes and visual effects
- **Interactive Feedback**: Visual feedback for winning combinations
- **Clean Interface**: Intuitive and user-friendly design

### Technical Features
- **React Hooks**: Built using modern React functional components with `useState` and `useEffect`
- **Conditional Rendering**: Dynamic UI updates based on game state
- **Game Reset Functionality**: Start new games and clear statistics
- **Performance Optimized**: Efficient state management and rendering

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-github-repo-url]
   cd tictac
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to play the game!

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🎯 How to Play

1. **Choose Game Mode**: Select either "2 Players" for local multiplayer or "vs Computer" to play against AI
2. **Make Your Move**: Click on any empty square to place your mark (X or O)
3. **Win Condition**: Get three of your marks in a row (horizontally, vertically, or diagonally)
4. **Track Progress**: Your wins, losses, and draws are automatically saved
5. **New Game**: Click "New Game" to start fresh or "Clear Stats" to reset all scores

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern gradients and animations
- **Local Storage API** - Persistent data storage
- **ESLint** - Code linting and quality assurance

## 📱 Screenshots

### Game Interface
![Game Screenshot](./screenshots/game-interface.png)
*Main game interface with score tracking*

### Mobile Responsive
![Mobile Screenshot](./screenshots/mobile-view.png)
*Responsive design for mobile devices*

### Winning Animation
![Winning Screenshot](./screenshots/winning-animation.png)
*Winning combination highlight animation*

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful color transitions
- **Hover Effects**: Interactive button and square animations
- **Winning Animations**: Special effects for winning combinations
- **Responsive Grid**: Adaptive layout for all screen sizes
- **Modern Typography**: Clean, readable fonts
- **Shadow Effects**: Depth and dimension with CSS shadows

## 🤖 AI Features

The computer opponent includes:
- **Winning Strategy**: AI tries to win when possible
- **Blocking Strategy**: AI blocks player winning moves
- **Random Fallback**: Random move selection when no strategic move is available
- **Thinking Delay**: Natural pause to simulate thinking time

## 📊 Game Statistics

The game tracks:
- Player X wins
- Player O wins
- Draw games
- Total games played
- Persistent storage across browser sessions

## 🚢 Deployment

### Netlify Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Live Demo
🌐 **Live Game**: [https://your-netlify-app.netlify.app](https://your-netlify-app.netlify.app)

## 📝 Project Structure

```
tictac/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          # Main game component
│   ├── App.css          # Game styling
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Future Enhancements

- [ ] Sound effects for moves and wins
- [ ] Multiple difficulty levels for AI
- [ ] Online multiplayer functionality
- [ ] Tournament mode
- [ ] Custom themes and color schemes
- [ ] Game replay feature
- [ ] Advanced AI with minimax algorithm

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Created with ❤️ by [Your Name]

---

**Enjoy playing Tic-Tac-Toe! 🎉**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
