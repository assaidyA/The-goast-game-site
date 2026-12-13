# 👻 The Ghost

A modern, multilingual games and videos hub — built from scratch with pure HTML, CSS, and JavaScript. No frameworks, no dependencies, just clean code and a ghostly vibe.

## ✨ Features

- 🌐 **Bilingual (English / Arabic)** — English by default, switch to Arabic with one click. Direction (LTR/RTL) flips automatically and your choice is saved.
- 🎮 **Game Hub** — Categorized library (Cars, Climbing, Normal, Memory, Puzzles) with easy expansion. Add a new game by dropping a single HTML file in the `games/` folder.
- 🎬 **Videos Section** — Ready for future video content.
- 🎨 **Animated UI** — Floating ghosts, glowing titles, animated gradients, and smooth 3D card hover effects.
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop.
- 🚀 **Zero Dependencies** — No libraries, no build steps. Just open and play.

## 🗂️ Project Structure

my-games-site/
├── index.html      # Main page (hero, categories, games grid)
├── style.css       # All styling and animations
├── script.js       # Game list, translations, language switcher
└── games/          # Each game is a standalone HTML file
    └── (your games here)

## 🛠️ How to Add a New Game

1. Create a new file inside `games/` (e.g., `games/car-race.html`).
2. Paste the game's code (HTML + CSS + JS in one file).
3. Open `script.js` and add one entry to the `games` array:

{
    id: 'car-race',
    title: 'Car Race',
    description: 'Dodge traffic and collect points!',
    icon: '🚗',
    category: 'cars',
    url: 'games/car-race.html'
}

4. Commit — Vercel deploys automatically.

## 🌍 Live Demo

👉 [the-ghost.vercel.app](https://the-ghost.vercel.app)

## 📧 Contact

**Ahmed assaidy** — [thegoast2026@gmail.com](mailto:thegoast2026@gmail.com)

---

Made with ❤️ and a little ghostly magic 👻
