# 📝 Memora – Memory Card Game

Memora is a simple and interactive memory card game built using **React**. The goal is to flip cards, find matching pairs, and complete the game in the fewest moves possible.

---

## 🚀 Features

* 🎴 Flip cards to reveal hidden emojis
* 🧠 Match pairs to score points
* 🔢 Move counter to track performance
* 🏆 Score tracking system
* 🔄 Restart game anytime
* ✨ Smooth animations and modern UI

---

## 🛠️ Tech Stack

* **React (Vite)**
* **JavaScript (ES6+)**
* **CSS3 (Custom styling + animations)**

---

## 📂 Project Structure

```
src/
│── components/
│   ├── Card.jsx
│   ├── GameHeader.jsx
│
│── App.jsx
│── main.jsx
│── index.css
```

---

## ⚙️ How It Works

1. The game initializes by shuffling pairs of emoji cards.
2. Each card has:

   * `id`
   * `value`
   * `isFlipped`
   * `isMatched`
3. On clicking a card:

   * It flips and reveals the emoji
   * Two flipped cards are compared
4. If they match:

   * They stay visible
   * Score increases
5. If they don’t match:

   * They flip back after a short delay
6. Moves are counted for every attempt

---

## ▶️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/memora.git
cd memora
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the project

```bash
npm run dev
```

---

## 🎮 Controls

* Click on any card to flip it
* Match two cards to score
* Use **Restart Game** button to reset

---

## 📌 Future Improvements

* ⏱ Add timer functionality
* 🏆 Win screen / completion message
* 🎚 Difficulty levels (grid size)
* 💾 Leaderboard system
* 🔊 Sound effects

---

## 🤝 Contributing

Feel free to fork this project and improve it. Pull requests are welcome.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Built by **Tridip Pramanick**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
