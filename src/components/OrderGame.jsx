import { useRef, useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import confetti from 'canvas-confetti';
import { playCorrect, playWrong } from '../audio.js';

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function OrderGame({ game, soundOn, onComplete }) {
  const [order, setOrder] = useState(() => shuffle(game.items));
  const [mistakes, setMistakes] = useState(0);
  const [message, setMessage] = useState(null);
  const [shake, setShake] = useState(false);
  const doneRef = useRef(false);

  function move(id, direction) {
    setOrder((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= prev.length) return prev;
      const copy = prev.slice();
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  }

  function check() {
    if (doneRef.current) return;
    const ids = order.map((item) => item.id);
    const ok = ids.every((id, index) => id === game.correctOrder[index]);

    if (ok) {
      doneRef.current = true;
      playCorrect(soundOn);
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.65 },
        disableForReducedMotion: true,
        colors: ['#22c55e', '#fbbf24', '#2563eb'],
      });
      setMessage({ type: 'ok', text: '¡Perfecto! El acto quedó armado.' });
      setTimeout(() => onComplete({ mistakes }), 750);
    } else {
      setMistakes((value) => value + 1);
      playWrong(soundOn);
      setMessage({ type: 'bad', text: 'Todavía no. Revisá qué parte va primero.' });
      setShake(true);
      setTimeout(() => setShake(false), 420);
    }
  }

  return (
    <div className="order-game">
      <p className="mini-prompt">{game.prompt}</p>

      <motion.div
        animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Reorder.Group axis="y" values={order} onReorder={setOrder} className="reorder-list">
          {order.map((item, index) => (
            <Reorder.Item
              key={item.id}
              value={item}
              className="reorder-item"
              whileDrag={{ scale: 1.03, zIndex: 30 }}
            >
              <span className="reorder-index">{index + 1}</span>
              <span className="reorder-label">{item.label}</span>
              <span
                className="reorder-btns"
                onPointerDownCapture={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => move(item.id, -1)}
                  aria-label="Subir"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(item.id, 1)}
                  aria-label="Bajar"
                >
                  ↓
                </button>
              </span>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </motion.div>

      <button
        type="button"
        className="btn btn-primary btn-wide"
        onClick={check}
        disabled={doneRef.current}
      >
        Comprobar orden
      </button>

      {message && <div className={`mini-msg ${message.type}`}>{message.text}</div>}
    </div>
  );
}
