import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Avatar from './Avatar.jsx';
import { playCorrect, playTap } from '../audio.js';

function clamp(value, min = 8, max = 92) {
  return Math.max(min, Math.min(max, value));
}

export default function ExploreGame({ game, soundOn, onComplete }) {
  const [pos, setPos] = useState(game.playerStart || { x: 50, y: 76 });
  const [collected, setCollected] = useState({});
  const [fact, setFact] = useState(null);
  const [moving, setMoving] = useState(false);
  const [message, setMessage] = useState(null);

  const walkTimer = useRef(null);
  const collectTimer = useRef(null);

  const objects = game.objects;
  const count = Object.keys(collected).length;

  function moveTo(x, y) {
    setPos({ x: clamp(x), y: clamp(y) });
    setMoving(true);
    clearTimeout(walkTimer.current);
    walkTimer.current = setTimeout(() => setMoving(false), 520);
  }

  function handleFloor(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    moveTo(x, y);
  }

  function visit(object) {
    playTap(soundOn);

    if (collected[object.id]) {
      setFact(object);
      setMessage(null);
      return;
    }

    moveTo(object.x, object.y);
    clearTimeout(collectTimer.current);
    collectTimer.current = setTimeout(() => {
      setCollected((prev) => ({ ...prev, [object.id]: true }));
      setFact(object);
      setMessage(null);
      playCorrect(soundOn);
    }, 560);
  }

  function closeFact() {
    setFact(null);
    if (Object.keys(collected).length === objects.length) {
      onComplete({ mistakes: 0 });
    }
  }

  const allCollected = count === objects.length;

  return (
    <div className="explore-game">
      <div className="mini-progress">
        <span>
          Objetos <strong>{count}</strong>/{objects.length}
        </span>
        {allCollected && <span className="combo">¡Recorrido completo!</span>}
      </div>

      <p className="mini-prompt">{game.prompt}</p>

      <div
        className={`explore-room${game.night ? ' night' : ''}`}
        onClick={handleFloor}
        role="presentation"
      >
        <div className="room-shelf" />
        <div className="room-rug" />
        <div className="room-desk desk-a" />
        <div className="room-desk desk-b" />
        <div className="room-plant">🪴</div>
        <div className="room-cooler">🚰</div>

        {objects.map((object) => (
          <button
            key={object.id}
            type="button"
            className={`room-object${collected[object.id] ? ' collected' : ''}`}
            style={{ left: `${object.x}%`, top: `${object.y}%` }}
            onClick={(event) => {
              event.stopPropagation();
              visit(object);
            }}
            aria-label={object.label}
          >
            <span className="room-object-icon">
              {collected[object.id] ? '✓' : object.icon}
            </span>
            <span className="room-object-label">{object.label}</span>
          </button>
        ))}

        <motion.div
          className={`room-player${moving ? ' moving' : ''}`}
          animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          transition={{ type: 'tween', duration: 0.5, ease: 'easeInOut' }}
        >
          <Avatar variant="vos" size={46} />
          <span className="room-player-tag">Vos</span>
        </motion.div>
      </div>

      <p className="tap-help">
        {game.hint || 'Tocá el piso para caminar y los objetos para revisarlos.'}
      </p>

      {message && <div className={`mini-msg ${message.type}`}>{message.text}</div>}

      <AnimatePresence>
        {fact && (
          <motion.div
            className="fact-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeFact}
          >
            <motion.div
              className="fact-card"
              initial={{ y: 30, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="fact-icon">{fact.icon}</span>
              <p className="fact-label">
                {fact.label} · Art. {fact.article}
              </p>
              <p className="fact-text">{fact.fact}</p>
              <button type="button" className="btn btn-primary btn-wide" onClick={closeFact}>
                {allCollected ? 'Terminar recorrido' : 'Seguir'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
