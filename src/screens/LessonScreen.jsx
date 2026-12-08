import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import Avatar from '../components/Avatar.jsx';
import { playCorrect, playTap } from '../audio.js';

const PARTICLE_COLORS = ['#2563eb', '#fde047', '#22c55e', '#f97316', '#ec4899'];

function articleNumber(point) {
  const match = point.match(/art\.?\s*(\d+)/i);
  return match ? match[1] : null;
}

export default function LessonScreen({ mission, soundOn, onFinish, onExit }) {
  const points = mission.teach && mission.teach.points ? mission.teach.points : [];
  const title = mission.teach && mission.teach.title ? mission.teach.title : mission.title;
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const total = points.length;
  const point = points[index];
  const art = articleNumber(point);
  const isLast = index >= total - 1;

  function reveal() {
    setRevealed(true);
    playCorrect(soundOn);
    confetti({
      particleCount: 30,
      spread: 65,
      origin: { y: 0.7 },
      disableForReducedMotion: true,
      colors: PARTICLE_COLORS,
    });
  }

  function handleTap() {
    if (!revealed) {
      reveal();
      return;
    }
    playTap(soundOn);
    if (isLast) {
      onFinish();
    } else {
      setIndex((current) => current + 1);
      setRevealed(false);
    }
  }

  return (
    <section className={`screen lesson-screen accent-${mission.accent}`}>
      <div className="lesson-deco" aria-hidden="true">
        <span className="deco-blob deco-1" />
        <span className="deco-blob deco-2" />
      </div>

      <header className="lesson-header">
        <button type="button" className="round-btn" onClick={onExit} aria-label="Volver al mapa">
          ‹
        </button>
        <span className="lesson-title">📖 Lección</span>
        <span className="lesson-count">
          {index + 1}/{total}
        </span>
      </header>

      <div className="lesson-body">
        <div className="lesson-npc">
          <span className="lesson-npc-avatar">
            <Avatar variant={mission.npc.avatar} size={54} />
          </span>
          <div className="lesson-npc-id">
            <span className="lesson-npc-name">{mission.npc.name}</span>
            <span className="lesson-npc-role">{mission.npc.role}</span>
          </div>
        </div>

        <div className="lesson-progress" aria-hidden="true">
          <motion.div
            className="lesson-progress-fill"
            animate={{ width: `${((index + 1) / total) * 100}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          />
        </div>

        <div className="lesson-card-area" onClick={handleTap}>
          <motion.div
            className="flip"
            animate={{ rotateY: revealed ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <div className="flip-face flip-front">
              <span className="flip-badge">{art ? `Art. ${art}` : '📌'}</span>
              <span className="flip-front-title">{title}</span>
              <span className="flip-hint">
                <motion.span
                  className="flip-tap"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                >
                  👆
                </motion.span>
                Tocá para revelar
              </span>
            </div>

            <div className="flip-face flip-back">
              <span className="flip-back-title">{title}</span>
              <p className="flip-back-text">{point}</p>
              <motion.span
                className="stamp"
                initial={{ scale: 2.4, rotate: -18, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14 }}
              >
                ✔
              </motion.span>
            </div>
          </motion.div>
        </div>

        <div className="lesson-dots" aria-hidden="true">
          {points.map((_, dotIndex) => (
            <span
              key={dotIndex}
              className={`lesson-dot${dotIndex === index ? ' active' : ''}${dotIndex < index ? ' done' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="lesson-footer">
        <motion.button
          type="button"
          className="btn btn-primary btn-xl btn-wide"
          onClick={handleTap}
          whileTap={{ scale: 0.96 }}
        >
          {!revealed ? 'Revelar' : isLast ? '¡A practicar!' : 'Siguiente'}
        </motion.button>
      </div>
    </section>
  );
}
