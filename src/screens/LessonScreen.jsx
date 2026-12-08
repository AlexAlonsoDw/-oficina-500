import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Avatar from '../components/Avatar.jsx';
import { playTap } from '../audio.js';

export default function LessonScreen({ mission, soundOn, onFinish, onExit }) {
  const points = mission.teach && mission.teach.points ? mission.teach.points : [];
  const title = mission.teach && mission.teach.title ? mission.teach.title : mission.title;
  const [index, setIndex] = useState(0);
  const total = points.length;
  const isLast = index >= total - 1;

  function next() {
    playTap(soundOn);
    if (isLast) {
      onFinish();
    } else {
      setIndex((current) => current + 1);
    }
  }

  return (
    <section className={`screen lesson-screen accent-${mission.accent}`}>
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
            <Avatar variant={mission.npc.avatar} size={60} />
          </span>
          <div className="lesson-npc-id">
            <span className="lesson-npc-name">{mission.npc.name}</span>
            <span className="lesson-npc-role">{mission.npc.role}</span>
          </div>
        </div>

        <div className="lesson-progress" aria-hidden="true">
          <div
            className="lesson-progress-fill"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="lesson-card"
            initial={{ opacity: 0, x: 48, rotate: 1.2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -48, rotate: -1.2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <span className="lesson-card-title">{title}</span>
            <p className="lesson-card-text">{points[index]}</p>
          </motion.div>
        </AnimatePresence>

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
          onClick={next}
          whileTap={{ scale: 0.96 }}
        >
          {isLast ? '¡A practicar!' : 'Siguiente'}
        </motion.button>
      </div>
    </section>
  );
}
