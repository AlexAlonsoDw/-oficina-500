import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { playCorrect, playWrong } from '../audio.js';

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MatchGame({ game, soundOn, onComplete }) {
  const [terms] = useState(() => shuffle(game.pairs.map((pair) => pair.term)));
  const [matched, setMatched] = useState({});
  const [selected, setSelected] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [message, setMessage] = useState(null);
  const [shake, setShake] = useState(null);

  const defRefs = useRef({});
  const doneRef = useRef(false);

  const count = Object.keys(matched).length;

  useEffect(() => {
    if (count === game.pairs.length && !doneRef.current) {
      doneRef.current = true;
      const timer = setTimeout(() => onComplete({ mistakes }), 650);
      return () => clearTimeout(timer);
    }
  }, [count, game.pairs.length, mistakes, onComplete]);

  function assign(term, pairId) {
    const pair = game.pairs.find((entry) => entry.id === pairId);
    if (!pair || matched[pairId]) return;

    if (pair.term === term) {
      setMatched((prev) => ({ ...prev, [pairId]: term }));
      setSelected(null);
      setMessage({ type: 'ok', text: '¡Pareja!' });
      playCorrect(soundOn);
    } else {
      setMistakes((value) => value + 1);
      setMessage({ type: 'bad', text: 'No es esa pareja.' });
      playWrong(soundOn);
      setShake(pairId);
      setTimeout(() => setShake(null), 420);
    }
  }

  function handleDragEnd(term, event, info) {
    const px = info.point.x;
    const py = info.point.y;

    for (const pair of game.pairs) {
      const el = defRefs.current[pair.id];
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
        assign(term, pair.id);
        return;
      }
    }
  }

  const available = terms.filter((term) => !Object.values(matched).includes(term));

  return (
    <div className="match-game">
      <div className="mini-progress">
        <span>
          Parejas <strong>{count}</strong>/{game.pairs.length}
        </span>
      </div>

      <p className="mini-prompt">{game.prompt}</p>

      <div className="term-pool">
        {available.map((term) => (
          <motion.div
            key={term}
            className={`term-chip${selected === term ? ' selected' : ''}`}
            drag
            dragSnapToOrigin
            dragElastic={0.15}
            dragMomentum={false}
            whileDrag={{ scale: 1.06, rotate: -2, zIndex: 40 }}
            onTap={() =>
              setSelected((current) => (current === term ? null : term))
            }
            onDragEnd={(event, info) => handleDragEnd(term, event, info)}
          >
            {term}
          </motion.div>
        ))}
        {available.length === 0 && <p className="pool-empty">¡Todas las parejas!</p>}
      </div>

      <div className="def-list">
        {game.pairs.map((pair) => (
          <motion.button
            key={pair.id}
            type="button"
            ref={(el) => {
              defRefs.current[pair.id] = el;
            }}
            className={`def-card${matched[pair.id] ? ' matched' : ''}`}
            animate={shake === pair.id ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => {
              if (selected) assign(selected, pair.id);
            }}
          >
            <span className="def-text">{pair.definition}</span>
            <span className="def-answer">{matched[pair.id] || ''}</span>
          </motion.button>
        ))}
      </div>

      {message && <div className={`mini-msg ${message.type}`}>{message.text}</div>}

      <p className="tap-help">Tocá un término y después su definición, o arrastralo.</p>
    </div>
  );
}
