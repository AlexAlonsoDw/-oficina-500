import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Avatar from '../components/Avatar.jsx';
import Scene from '../components/Scene.jsx';
import { playTap } from '../audio.js';

function useTypewriter(text, speed = 18) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    setShown('');
    setDone(false);
    let index = 0;
    timer.current = setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer.current);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(timer.current);
  }, [text, speed]);

  function finish() {
    clearInterval(timer.current);
    setShown(text);
    setDone(true);
  }

  return { shown, done, finish };
}

export default function DialogueScreen({ mission, index, soundOn, onAdvance, onSkip, onExit }) {
  const line = mission.dialogue[index] || mission.dialogue[mission.dialogue.length - 1];
  const total = mission.dialogue.length;
  const isLast = index >= total - 1;
  const { shown, done, finish } = useTypewriter(line.text, 17);

  function advance() {
    if (!done) {
      finish();
      return;
    }
    playTap(soundOn);
    onAdvance();
  }

  return (
    <section className="screen dialogue-screen">
      <div className="dialogue-top">
        <button type="button" className="round-btn" onClick={onExit} aria-label="Volver al mapa">
          ‹
        </button>
        <span className="dialogue-mission">{mission.title}</span>
        <button type="button" className="round-btn" onClick={advance} aria-label="Siguiente">
          ▸
        </button>
      </div>

      <div className="stage" onClick={advance}>
        <Scene avatar={line.avatar} accent={mission.accent} />
      </div>

      <motion.div
        className="dialogue-panel"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onClick={advance}
      >
        <div className="dialogue-head">
          <span className="dialogue-avatar">
            <Avatar variant={line.avatar} size={44} />
          </span>
          <div className="dialogue-id">
            <span className="dialogue-name">{line.speaker}</span>
            <span className="dialogue-role">{mission.npc.role}</span>
          </div>
          <span className="dialogue-count">
            {index + 1}/{total}
          </span>
        </div>

        <p className="dialogue-text">
          {shown}
          {!done && <span className="type-cursor">▍</span>}
        </p>

        <div className="dialogue-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={(event) => {
              event.stopPropagation();
              onSkip();
            }}
          >
            Saltear
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={(event) => {
              event.stopPropagation();
              advance();
            }}
          >
            {isLast ? 'Ir al minijuego' : 'Continuar'}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
