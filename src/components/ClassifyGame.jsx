import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { playCorrect, playWrong } from '../audio.js';

export default function ClassifyGame({ game, soundOn, onComplete }) {
  const items = game.items;
  const bins = game.bins;

  const [placed, setPlaced] = useState({});
  const [selected, setSelected] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [message, setMessage] = useState(null);
  const [shakeId, setShakeId] = useState(null);
  const [combo, setCombo] = useState(0);

  const binRefs = useRef({});
  const doneRef = useRef(false);

  const placedCount = Object.keys(placed).length;

  useEffect(() => {
    if (placedCount === items.length && !doneRef.current) {
      doneRef.current = true;
      const timer = setTimeout(() => onComplete({ mistakes }), 700);
      return () => clearTimeout(timer);
    }
  }, [placedCount, items.length, mistakes, onComplete]);

  function assign(itemId, binId) {
    const item = items.find((entry) => entry.id === itemId);
    if (!item || placed[itemId]) return;

    if (item.bin === binId) {
      setPlaced((prev) => ({ ...prev, [itemId]: binId }));
      setSelected(null);
      setMessage({ type: 'ok', text: '¡Bien!' });
      setCombo((value) => value + 1);
      playCorrect(soundOn);
      confetti({
        particleCount: 22,
        spread: 42,
        startVelocity: 20,
        origin: { y: 0.72 },
        disableForReducedMotion: true,
        colors: ['#22c55e', '#fbbf24', '#2563eb'],
      });
    } else {
      setMistakes((value) => value + 1);
      setCombo(0);
      setMessage({ type: 'bad', text: `Casi: «${item.label}» no va ahí.` });
      playWrong(soundOn);
      setShakeId(itemId);
      setTimeout(() => setShakeId(null), 420);
    }
  }

  function handleDragEnd(itemId, event, info) {
    const px = info.point.x;
    const py = info.point.y;

    for (const bin of bins) {
      const el = binRefs.current[bin.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const left = rect.left + window.scrollX;
      const top = rect.top + window.scrollY;
      if (
        px >= left &&
        px <= left + rect.width &&
        py >= top &&
        py <= top + rect.height
      ) {
        assign(itemId, bin.id);
        return;
      }
    }
  }

  const remaining = items.filter((item) => !placed[item.id]);

  return (
    <div className="classify">
      <div className="mini-progress">
        <span>
          Colocadas <strong>{placedCount}</strong>/{items.length}
        </span>
        {combo >= 2 && <span className="combo">Racha x{combo}</span>}
      </div>

      <p className="mini-prompt">{game.prompt}</p>

      <div className="item-pool">
        <AnimatePresence initial={false}>
          {remaining.map((item) => (
            <motion.div
              key={item.id}
              className={`item-chip${selected === item.id ? ' selected' : ''}`}
              drag
              dragSnapToOrigin
              dragElastic={0.15}
              dragMomentum={false}
              whileDrag={{ scale: 1.06, rotate: -2, zIndex: 40 }}
              onTap={() =>
                setSelected((current) => (current === item.id ? null : item.id))
              }
              onDragEnd={(event, info) => handleDragEnd(item.id, event, info)}
              animate={
                shakeId === item.id ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }
              }
              transition={{ duration: 0.4 }}
              layout
            >
              {item.label}
            </motion.div>
          ))}
        </AnimatePresence>
        {remaining.length === 0 && (
          <p className="pool-empty">¡Todo clasificado!</p>
        )}
      </div>

      <div className="bin-grid">
        {bins.map((bin) => (
          <div
            key={bin.id}
            ref={(el) => {
              binRefs.current[bin.id] = el;
            }}
            className={`bin bin-${bin.color}${selected ? ' is-target' : ''}`}
            onClick={() => {
              if (selected) assign(selected, bin.id);
            }}
          >
            <span className="bin-label">{bin.label}</span>
            <div className="bin-placed">
              {items
                .filter((item) => placed[item.id] === bin.id)
                .map((item) => (
                  <span key={item.id} className="bin-tag">
                    {item.label}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>

      {message && (
        <motion.div
          key={message.text}
          className={`mini-msg ${message.type}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {message.text}
        </motion.div>
      )}

      <p className="tap-help">
        Tocá una tarjeta y después la columna, o arrastrala.
      </p>
    </div>
  );
}
