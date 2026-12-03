import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { playCorrect, playWrong } from '../audio.js';

export default function FillGame({ game, soundOn, onComplete }) {
  const [placed, setPlaced] = useState({});
  const [selected, setSelected] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [message, setMessage] = useState(null);
  const [shake, setShake] = useState(null);

  const slotRefs = useRef({});
  const doneRef = useRef(false);

  const sentences = game.sentences;
  const usedWords = Object.values(placed);
  const available = game.words.filter((word) => !usedWords.includes(word));
  const placedCount = Object.keys(placed).length;

  useEffect(() => {
    if (placedCount === sentences.length && !doneRef.current) {
      doneRef.current = true;
      const timer = setTimeout(() => onComplete({ mistakes }), 650);
      return () => clearTimeout(timer);
    }
  }, [placedCount, sentences.length, mistakes, onComplete]);

  function assign(sentenceId, word) {
    const sentence = sentences.find((entry) => entry.id === sentenceId);
    if (!sentence || placed[sentenceId]) return;

    if (sentence.answer === word) {
      setPlaced((prev) => ({ ...prev, [sentenceId]: word }));
      setSelected(null);
      setMessage({ type: 'ok', text: '¡Bien!' });
      playCorrect(soundOn);
    } else {
      setMistakes((value) => value + 1);
      setMessage({ type: 'bad', text: 'Esa palabra no va en ese espacio.' });
      playWrong(soundOn);
      setShake(sentenceId);
      setTimeout(() => setShake(null), 420);
    }
  }

  function handleDragEnd(word, event, info) {
    const px = info.point.x;
    const py = info.point.y;

    for (const sentence of sentences) {
      const el = slotRefs.current[sentence.id];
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
        assign(sentence.id, word);
        return;
      }
    }
  }

  return (
    <div className="fill-game">
      <div className="mini-progress">
        <span>
          Espacios <strong>{placedCount}</strong>/{sentences.length}
        </span>
      </div>

      <p className="mini-prompt">{game.prompt}</p>

      <div className="fill-paper">
        {sentences.map((sentence) => (
          <motion.div
            key={sentence.id}
            className="fill-sentence"
            animate={shake === sentence.id ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {sentence.before}
            <button
              type="button"
              ref={(el) => {
                slotRefs.current[sentence.id] = el;
              }}
              className={`fill-blank${placed[sentence.id] ? ' filled' : ''}`}
              onClick={() => {
                if (selected && !placed[sentence.id]) assign(sentence.id, selected);
              }}
            >
              {placed[sentence.id] || '____'}
            </button>
            {sentence.after}
          </motion.div>
        ))}
      </div>

      <div className="word-pool">
        {available.map((word) => (
          <motion.div
            key={word}
            className={`word-chip${selected === word ? ' selected' : ''}`}
            drag
            dragSnapToOrigin
            dragElastic={0.15}
            dragMomentum={false}
            whileDrag={{ scale: 1.06, rotate: -2, zIndex: 40 }}
            onTap={() =>
              setSelected((current) => (current === word ? null : word))
            }
            onDragEnd={(event, info) => handleDragEnd(word, event, info)}
          >
            {word}
          </motion.div>
        ))}
        {available.length === 0 && <p className="pool-empty">¡Todo completo!</p>}
      </div>

      {message && <div className={`mini-msg ${message.type}`}>{message.text}</div>}

      <p className="tap-help">Tocá una palabra y después el espacio, o arrastrala.</p>
    </div>
  );
}
