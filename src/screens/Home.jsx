import { motion } from 'framer-motion';
import Avatar from '../components/Avatar.jsx';
import { ARTICLES } from '../articles.js';

const CAST = [
  { variant: 'elena', name: 'Elena' },
  { variant: 'mateo', name: 'Mateo' },
  { variant: 'archivo', name: 'Don Archivo' },
  { variant: 'sofia', name: 'Sofía' },
];

export default function Home({
  state,
  total,
  completedCount,
  readCount,
  comodines,
  onEnter,
  onArchive,
  onToggleSound,
  onReset,
}) {
  const hasProgress = state.xp > 0 || completedCount > 0;

  function handleReset() {
    if (window.confirm('¿Borrar todo el progreso guardado?')) {
      onReset();
    }
  }

  return (
    <section className="screen home-screen">
      <div className="home-deco" aria-hidden="true">
        <span className="deco-blob deco-1" />
        <span className="deco-blob deco-2" />
        <span className="deco-badge">D500</span>
      </div>

      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      >
        <div className="home-logo">500</div>
        <h1 className="home-title">Oficina 500</h1>
        <p className="home-sub">
          Un juego de misiones para memorizar el Decreto 500/991.
        </p>

        <div className="cast-row">
          {CAST.map((person, index) => (
            <motion.div
              className="cast-member"
              key={person.variant}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08 }}
            >
              <span className={`cast-frame accent-${['teal', 'blue', 'violet', 'rose'][index]}`}>
                <Avatar variant={person.variant} size={54} />
              </span>
              <span className="cast-name">{person.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="home-stats">
          <div className="stat">
            <span className="stat-value">⚡ {state.xp}</span>
            <span className="stat-label">XP</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              🏅 {completedCount}/{total}
            </span>
            <span className="stat-label">Misiones</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              📚 {readCount}/{ARTICLES.length}
            </span>
            <span className="stat-label">Archivo</span>
          </div>
          <div className="stat">
            <span className="stat-value">🃏 {comodines}</span>
            <span className="stat-label">Comodines</span>
          </div>
        </div>

        <div className="home-actions">
          <motion.button
            type="button"
            className="btn btn-primary btn-xl btn-wide"
            onClick={onEnter}
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02 }}
          >
            {hasProgress ? 'Continuar la historia' : 'Entrar a la oficina'}
          </motion.button>
          <button type="button" className="btn btn-ghost btn-wide" onClick={onArchive}>
            📚 Archivo del decreto ({readCount}/{ARTICLES.length})
          </button>
        </div>

        <p className="home-hint">
          Hablá con los NPCs, resolvé desafíos y usá comodines para consultar los artículos.
        </p>

        <div className="home-footer">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-pressed={state.soundOn}
          >
            {state.soundOn ? '🔊 Sonido' : '🔇 Silencio'}
          </button>
          <button type="button" className="icon-btn danger" onClick={handleReset}>
            Reiniciar progreso
          </button>
        </div>
      </motion.div>
    </section>
  );
}
