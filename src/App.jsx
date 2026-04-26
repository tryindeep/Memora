import { useState, useEffect } from "react";
import { GameHeader } from "./components/GameHeader";
import { Card } from "./components/Card";

const values = [
  "🍎","🍌","🍇","🍊",
  "🍓","🥝","🍑","🍒",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  // initialize game
  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    const shuffled = [...values, ...values]
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));

    setCards(shuffled);
    setFlipped([]);
    setMoves(0);
    setScore(0);
  };

  const handleClick = (id) => {
    if (flipped.length === 2 || flipped.includes(id)) return;

    const updatedCards = cards.map((card) =>
      card.id === id ? { ...card, isFlipped: true } : card
    );

    const newFlipped = [...flipped, id];

    setCards(updatedCards);
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);

      const [first, second] = newFlipped.map((i) =>
        updatedCards.find((c) => c.id === i)
      );

      if (first.value === second.value) {
        // match
        setCards((prev) =>
          prev.map((c) =>
            newFlipped.includes(c.id)
              ? { ...c, isMatched: true }
              : c
          )
        );
        setScore((prev) => prev + 1);
        setFlipped([]);
      } else {
        // not match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              newFlipped.includes(c.id)
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlipped([]);
        }, 800);
      }
    }
  };

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={startGame} />

      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card.value}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={() => handleClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;