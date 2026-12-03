import { motion } from 'framer-motion';
import { playTap } from '../audio.js';
import { ARTICLES } from '../articles.js';

function statusOf(index, missions, completed) {
  if (completed[missions[index].id]) return 'done';
  if (index === 0 || completed[missions[index - 1].id]) return 'open';
  return 'locked';
}

const STATUS_LABEL = {
  done: 'Completada',
  open: 'Disponible',
  locked: 'Bloqueada',
};

export default function MapScreen({
  state,
  missions,
  readCount,
  comodines,
  onStartMission,
  onArchive,
  onHome,
  onToggleSound,
}) {
  return (
    <section className="screen map-screen">
      <header className="map-header">
        <button type="button" className="round-btn" onClick={onHome} aria-label="Inicio">
          ‹
        </button>
        <h1 className="map-title">Mapa de misiones</h1>
        <div className="map-pills">
          <span className="pill">⚡ {state.xp}</span>
          <button
            type="button"
            className="round-btn sound"
            onClick={onToggleSound}
            aria-label={state.soundOn ? 'Apagar sonido' : 'Activar sonido'}
          >
            {state.soundOn ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      <p className="map-sub">
        Elegí una misión. Completalas en orden para desbloquear la siguiente. · 🃏{' '}
        {comodines} comodines
      </p>

      <div className="mission-path">
        {missions.map((mission, index) => {
          const status = statusOf(index, missions, state.completed);
          return (
            <motion.div
              key={mission.id}
              className={`mission-stop ${status} accent-${mission.accent}`}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06, type: 'spring', stiffness: 260, damping: 24 }}
            >
              <div className="mission-node">
                {status === 'done' ? '✓' : mission.icon}
              </div>

              <div className="mission-card">
                <div className="mission-top">
                  <span className="mission-order">Misión {mission.order}</span>
                  <span className={`status-badge ${status}`}>{STATUS_LABEL[status]}</span>
                </div>
                <h2 className="mission-title">{mission.title}</h2>
                <p className="mission-subtitle">{mission.subtitle}</p>

                <button
                  type="button"
                  className={`mission-btn ${status === 'locked' ? 'locked' : ''}`}
                  disabled={status === 'locked'}
                  onClick={() => {
                    if (status !== 'locked') {
                      playTap(state.soundOn);
                      onStartMission(mission.id);
                    }
                  }}
                >
                  {status === 'done' ? 'Repetir' : status === 'open' ? 'Jugar' : 'Bloqueada'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button type="button" className="archive-card" onClick={onArchive}>
        <span className="archive-icon">📚</span>
        <span className="archive-text">
          <strong>Archivo del decreto</strong>
          <small>
            Arts. 1 a 135 · {readCount}/{ARTICLES.length} leídos
          </small>
        </span>
        <span className="archive-chevron" aria-hidden="true">
          ›
        </span>
      </button>
    </section>
  );
}
